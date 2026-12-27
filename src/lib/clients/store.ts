import { promises as fs } from 'fs';
import path from 'path';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';

export interface ClientSite {
  slug: string;
  design: string;
  data: Record<string, unknown>;
  updated_at?: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'client-sites.json');

const readLocal = async (): Promise<ClientSite[]> =>
  fs
    .readFile(FILE, 'utf-8')
    .then((raw) => {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ClientSite[]) : [];
    })
    .catch(() => []);

export async function listClientSites(): Promise<ClientSite[]> {
  if (isSupabaseConfigured()) {
    const db = await createClient();
    const { data, error } = await db
      .from('client_sites')
      .select('slug, design, data, updated_at')
      .order('updated_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data as ClientSite[]) ?? [];
  }
  const items = await readLocal();
  return items.sort((a, b) => (b.updated_at ?? '').localeCompare(a.updated_at ?? ''));
}

export async function getClientSite(slug: string): Promise<ClientSite | undefined> {
  if (!isSupabaseConfigured()) return (await readLocal()).find((s) => s.slug === slug);
  const db = await createClient();
  const { data, error } = await db
    .rpc('get_client_site', { p_slug: slug })
    .maybeSingle<ClientSite>();
  if (error) throw new Error(error.message);
  return data ?? undefined;
}

export async function saveClientSite(site: ClientSite): Promise<void> {
  const stamped: ClientSite = {
    ...site,
    updated_at: new Date().toISOString(),
  };
  if (isSupabaseConfigured()) {
    const db = await createClient();
    const { error } = await db.from('client_sites').upsert(stamped);
    if (error) throw new Error(error.message);
    return;
  }
  const rest = (await readLocal()).filter((s) => s.slug !== site.slug);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify([stamped, ...rest], null, 2), 'utf-8');
}

export async function deleteClientSite(slug: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const db = await createClient();
    const { error } = await db.from('client_sites').delete().eq('slug', slug);
    if (error) throw new Error(error.message);
    return;
  }
  const rest = (await readLocal()).filter((s) => s.slug !== slug);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(rest, null, 2), 'utf-8');
}
