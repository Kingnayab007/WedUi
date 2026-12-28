import crypto from 'crypto';
import type {
  Invitation,
  InvitationEvent,
  InvitationFormValues,
  InvitationStatus,
} from '@/types/invitation';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient as createSupabaseServerClient } from '@/lib/supabase/server';
import { normalizeRegion, normalizeTradition } from '@/lib/catalog/traditions';
import { normalizeTier } from '@/lib/catalog/tiers';
import { readLocalInvitations, writeLocalInvitations } from './local-store';

function sortEvents(events: InvitationEvent[]): InvitationEvent[] {
  return [...events].sort((a, b) => a.sort_order - b.sort_order);
}

function mapSupabaseInvitation(row: Record<string, unknown>): Invitation {
  const rawEvents = (row.invitation_events as InvitationEvent[] | undefined) ?? [];
  return {
    id: row.id as string,
    slug: row.slug as string,
    category: row.category as Invitation['category'],
    status: row.status as Invitation['status'],
    master_theme: row.master_theme as Invitation['master_theme'],
    hero_image_url: (row.hero_image_url as string | null) ?? null,
    motif_style: (row.motif_style as Invitation['motif_style']) ?? 'none',
    tradition: normalizeTradition(row.tradition),
    region: normalizeRegion(row.region),
    tier: normalizeTier(row.tier),
    custom_domain: (row.custom_domain as string | null) ?? null,
    custom_tokens: (row.custom_tokens as Invitation['custom_tokens']) ?? null,
    default_locale: (row.default_locale as Invitation['default_locale']) ?? 'en',
    supported_locales: (row.supported_locales as Invitation['supported_locales']) ?? ['en'],
    localized_content: (row.localized_content as Invitation['localized_content']) ?? {},
    og_config: (row.og_config as Invitation['og_config']) ?? {},
    preview_token: row.preview_token as string,
    created_by: (row.created_by as string | null) ?? null,
    published_at: (row.published_at as string | null) ?? null,
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
    events: sortEvents(rawEvents),
  };
}

export async function listInvitations(): Promise<Invitation[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('invitations')
      .select('*, invitation_events(*)')
      .order('updated_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => mapSupabaseInvitation(row as Record<string, unknown>));
  }

  const items = await readLocalInvitations();
  return [...items].sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );
}

export async function listPublishedInvitations(): Promise<Invitation[]> {
  const all = await listInvitations();
  return all.filter((inv) => inv.status === 'published');
}

export async function getInvitationById(id: string): Promise<Invitation | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('invitations')
      .select('*, invitation_events(*)')
      .eq('id', id)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data ? mapSupabaseInvitation(data as Record<string, unknown>) : null;
  }

  const items = await readLocalInvitations();
  const found = items.find((i) => i.id === id);
  return found ? { ...found, events: sortEvents(found.events) } : null;
}

export async function getInvitationBySlug(
  slug: string,
  options?: { previewToken?: string; includeDrafts?: boolean }
): Promise<Invitation | null> {
  let invitation: Invitation | null = null;

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('invitations')
      .select('*, invitation_events(*)')
      .eq('slug', slug)
      .maybeSingle();

    if (error) return null;
    invitation = data ? mapSupabaseInvitation(data as Record<string, unknown>) : null;
  } else {
    const items = await readLocalInvitations();
    const found = items.find((i) => i.slug === slug);
    invitation = found ? { ...found, events: sortEvents(found.events) } : null;
  }

  if (!invitation) return null;
  if (options?.includeDrafts) return invitation;
  if (invitation.status === 'published' || invitation.status === 'archived') {
    return invitation;
  }
  if (options?.previewToken && options.previewToken === invitation.preview_token) {
    return invitation;
  }
  return null;
}

export async function getEventById(
  eventId: string
): Promise<{ event: InvitationEvent; invitation: Invitation } | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('invitation_events')
      .select('*')
      .eq('id', eventId)
      .maybeSingle();

    if (error || !data) return null;
    const inv = await getInvitationById((data as InvitationEvent).invitation_id);
    if (!inv) return null;
    return { event: data as InvitationEvent, invitation: inv };
  }

  const items = await readLocalInvitations();
  for (const inv of items) {
    const evt = inv.events.find((e) => e.id === eventId);
    if (evt) return { event: evt, invitation: inv };
  }
  return null;
}

export async function isSlugAvailable(slug: string, excludeId?: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    let query = supabase.from('invitations').select('id').eq('slug', slug);
    if (excludeId) query = query.neq('id', excludeId);
    const { data } = await query;
    return !data || data.length === 0;
  }

  const items = await readLocalInvitations();
  return !items.some((i) => i.slug === slug && i.id !== excludeId);
}

function normalizeEvents(
  invitationId: string,
  events: InvitationFormValues['events']
): InvitationEvent[] {
  return events.map((evt, index) => ({
    id: evt.id && evt.id.length > 0 ? evt.id : crypto.randomUUID(),
    invitation_id: invitationId,
    sort_order: index,
    event_type: evt.event_type,
    start_at: evt.start_at,
    end_at: evt.end_at || null,
    timezone: evt.timezone || 'Asia/Kolkata',
    venue_address: evt.venue_address || null,
    maps_url: evt.maps_url || null,
    latitude: evt.latitude ?? null,
    longitude: evt.longitude ?? null,
    contrast_preset: evt.contrast_preset || 'inherit',
    card_image_url: evt.card_image_url || null,
    custom_palette: evt.custom_palette ?? null,
    localized_details: evt.localized_details as InvitationEvent['localized_details'],
  }));
}

export async function saveInvitation(
  input: InvitationFormValues
): Promise<Invitation> {
  const now = new Date().toISOString();
  const isUpdate = Boolean(input.id);

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const payload = {
      slug: input.slug,
      category: input.category,
      status: input.status,
      master_theme: input.master_theme,
      hero_image_url: input.hero_image_url || null,
      motif_style: input.motif_style,
      tradition: normalizeTradition(input.tradition),
      region: normalizeRegion(input.region),
      tier: normalizeTier(input.tier),
      custom_domain: input.custom_domain?.trim() || null,
      custom_tokens: input.custom_tokens ?? null,
      default_locale: input.default_locale,
      supported_locales: input.supported_locales,
      localized_content: input.localized_content,
      og_config: input.og_config ?? {},
      published_at: input.status === 'published' ? now : null,
    };

    let invitationId = input.id;

    if (isUpdate && invitationId) {
      const { error } = await supabase
        .from('invitations')
        .update(payload)
        .eq('id', invitationId);
      if (error) throw new Error(error.message);
    } else {
      const { data, error } = await supabase
        .from('invitations')
        .insert(payload)
        .select('id')
        .single();
      if (error) throw new Error(error.message);
      invitationId = data.id as string;
    }

    // Sync events cleanly (replace set for deterministic sort_order)
    await supabase.from('invitation_events').delete().eq('invitation_id', invitationId);
    const normalizedEvents = normalizeEvents(invitationId!, input.events);
    if (normalizedEvents.length > 0) {
      const { error: evError } = await supabase.from('invitation_events').insert(
        normalizedEvents.map((e) => ({
          id: e.id,
          invitation_id: e.invitation_id,
          sort_order: e.sort_order,
          event_type: e.event_type,
          start_at: e.start_at,
          end_at: e.end_at,
          timezone: e.timezone,
          venue_address: e.venue_address,
          maps_url: e.maps_url,
          latitude: e.latitude,
          longitude: e.longitude,
          contrast_preset: e.contrast_preset,
          card_image_url: e.card_image_url,
          custom_palette: e.custom_palette,
          localized_details: e.localized_details,
        }))
      );
      if (evError) throw new Error(evError.message);
    }

    const saved = await getInvitationById(invitationId!);
    if (!saved) throw new Error('Failed to load saved invitation');
    return saved;
  }

  const items = await readLocalInvitations();
  const existingIndex = input.id ? items.findIndex((i) => i.id === input.id) : -1;

  if (existingIndex >= 0) {
    const existing = items[existingIndex];
    const updated: Invitation = {
      ...existing,
      slug: input.slug,
      category: input.category,
      status: input.status,
      master_theme: input.master_theme,
      hero_image_url: input.hero_image_url || null,
      motif_style: input.motif_style,
      tradition: normalizeTradition(input.tradition),
      region: normalizeRegion(input.region),
      tier: normalizeTier(input.tier),
      custom_domain: input.custom_domain?.trim() || null,
      custom_tokens: input.custom_tokens ?? null,
      default_locale: input.default_locale,
      supported_locales: input.supported_locales,
      localized_content: input.localized_content as Invitation['localized_content'],
      og_config: input.og_config ?? {},
      published_at:
        input.status === 'published' ? existing.published_at || now : existing.published_at,
      updated_at: now,
      events: normalizeEvents(existing.id, input.events),
    };
    items[existingIndex] = updated;
    await writeLocalInvitations(items);
    return updated;
  }

  const newId = crypto.randomUUID();
  const created: Invitation = {
    id: newId,
    slug: input.slug,
    category: input.category,
    status: input.status,
    master_theme: input.master_theme,
    hero_image_url: input.hero_image_url || null,
    motif_style: input.motif_style,
    tradition: normalizeTradition(input.tradition),
    region: normalizeRegion(input.region),
    tier: normalizeTier(input.tier),
    custom_domain: input.custom_domain?.trim() || null,
    custom_tokens: input.custom_tokens ?? null,
    default_locale: input.default_locale,
    supported_locales: input.supported_locales,
    localized_content: input.localized_content as Invitation['localized_content'],
    og_config: input.og_config ?? {},
    preview_token: crypto.randomUUID(),
    published_at: input.status === 'published' ? now : null,
    created_at: now,
    updated_at: now,
    events: normalizeEvents(newId, input.events),
  };
  items.unshift(created);
  await writeLocalInvitations(items);
  return created;
}

export async function updateInvitationStatus(
  id: string,
  status: InvitationStatus
): Promise<Invitation | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase
      .from('invitations')
      .update({
        status,
        published_at: status === 'published' ? new Date().toISOString() : undefined,
      })
      .eq('id', id);
    if (error) throw new Error(error.message);
    return getInvitationById(id);
  }

  const items = await readLocalInvitations();
  const idx = items.findIndex((i) => i.id === id);
  if (idx < 0) return null;
  items[idx] = {
    ...items[idx],
    status,
    published_at:
      status === 'published'
        ? items[idx].published_at || new Date().toISOString()
        : items[idx].published_at,
    updated_at: new Date().toISOString(),
  };
  await writeLocalInvitations(items);
  return items[idx];
}

export async function duplicateInvitation(id: string): Promise<Invitation | null> {
  const source = await getInvitationById(id);
  if (!source) return null;

  const baseSlug = `${source.slug}-copy`;
  let candidateSlug = baseSlug;
  let counter = 2;
  while (!(await isSlugAvailable(candidateSlug))) {
    candidateSlug = `${baseSlug}-${counter++}`;
  }

  return saveInvitation({
    slug: candidateSlug,
    category: source.category,
    status: 'draft',
    master_theme: source.master_theme,
    hero_image_url: source.hero_image_url ?? '',
    motif_style: source.motif_style,
    tradition: source.tradition ?? undefined,
    region: source.region ?? undefined,
    tier: normalizeTier(source.tier),
    custom_domain: source.custom_domain ?? undefined,
    custom_tokens: source.custom_tokens ?? undefined,
    default_locale: source.default_locale,
    supported_locales: source.supported_locales,
    localized_content: source.localized_content,
    og_config: source.og_config,
    events: source.events.map((e, idx) => ({
      sort_order: idx,
      event_type: e.event_type,
      start_at: e.start_at,
      end_at: e.end_at ?? '',
      timezone: e.timezone,
      venue_address: e.venue_address ?? '',
      maps_url: e.maps_url ?? '',
      latitude: e.latitude ?? null,
      longitude: e.longitude ?? null,
      contrast_preset: e.contrast_preset,
      card_image_url: e.card_image_url ?? '',
      custom_palette: e.custom_palette ?? undefined,
      localized_details: e.localized_details,
    })),
  });
}

export async function deleteInvitation(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from('invitations').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return true;
  }

  const items = await readLocalInvitations();
  const next = items.filter((i) => i.id !== id);
  if (next.length === items.length) return false;
  await writeLocalInvitations(next);
  return true;
}
