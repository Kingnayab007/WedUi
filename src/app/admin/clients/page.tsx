import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { ExternalLink, Globe, Pencil, Plus, Trash2 } from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { DESIGNS } from '@/lib/catalog/tiers';
import { defaultData } from '@/lib/clients/defaults';
import {
  deleteClientSite,
  getClientSite,
  listClientSites,
  saveClientSite,
} from '@/lib/clients/store';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Client Sites',
};

async function save(form: FormData) {
  'use server';
  await requireAdmin();
  const slug = String(form.get('slug') ?? '')
    .trim()
    .toLowerCase();
  const design = String(form.get('design') ?? '');
  const text = String(form.get('data') ?? '').trim();
  const base = defaultData(design);

  if (!/^[a-z0-9-]+$/.test(slug) || !base) {
    redirect(
      `/admin/clients?error=${encodeURIComponent(
        'Link name must use only lowercase letters, numbers, and hyphens, with a valid design.'
      )}`
    );
  }

  let parsedData: Record<string, unknown>;
  if (!text) {
    const old = await getClientSite(slug);
    parsedData =
      old?.design === design ? old.data : (base as Record<string, unknown>);
  } else {
    try {
      const candidate = JSON.parse(text);
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
        redirect(
          `/admin/clients?slug=${encodeURIComponent(slug)}&error=${encodeURIComponent(
            'Details must be a JSON object.'
          )}`
        );
      }
      parsedData = candidate as Record<string, unknown>;
    } catch {
      redirect(
        `/admin/clients?slug=${encodeURIComponent(slug)}&error=${encodeURIComponent(
          'Invalid JSON syntax in Details. Please fix and try again.'
        )}`
      );
    }
  }

  await saveClientSite({ slug, design, data: parsedData });
  revalidatePath('/admin/clients');
  revalidatePath(`/i/${slug}`);
  revalidatePath(`/i/${slug}/rsvp`);
  redirect(`/admin/clients?slug=${encodeURIComponent(slug)}&saved=1`);
}

async function remove(form: FormData) {
  'use server';
  await requireAdmin();
  const slug = String(form.get('slug') ?? '').trim();
  if (slug) {
    await deleteClientSite(slug);
    revalidatePath('/admin/clients');
    revalidatePath(`/i/${slug}`);
  }
  redirect('/admin/clients');
}

export default async function Clients({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string; saved?: string; error?: string }>;
}) {
  const { slug, saved, error } = await searchParams;
  const [sites, activeSite] = await Promise.all([
    listClientSites(),
    slug ? getClientSite(slug) : Promise.resolve(undefined),
  ]);

  const designOptions = DESIGNS.filter((d) => defaultData(d.id));
  const designName = (id: string) =>
    designOptions.find((d) => d.id === id)?.name ?? id;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">
            Per-Client Live Sites
          </h1>
          <p className="mt-1 text-sm text-[#5C534A]">
            Publish dedicated <code className="rounded bg-[#EFE9DE] px-1.5 py-0.5 text-xs">/i/your-slug</code>{' '}
            URLs running the full Udaipur Palace, Phulkari Haveli, or Signature Theme experience.
          </p>
        </div>

        <Link
          href="/admin/clients"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D8C7A8] bg-white px-4 text-xs font-semibold text-[#1F1A17] hover:bg-[#F4EFE7]"
        >
          <Plus className="h-3.5 w-3.5 text-[#8C6828]" />
          New Client Site
        </Link>
      </div>

      {saved && activeSite && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
          <span>Saved and published /i/{activeSite.slug}</span>
          <a
            href={`/i/${activeSite.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline"
          >
            Open Live <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800">
          {error}
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Existing Client Sites List */}
        <aside className="lg:col-span-4 space-y-3">
          <div className="rounded-2xl border border-[#E5DED2] bg-white p-4">
            <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8C6828]">
              <Globe className="h-3.5 w-3.5" />
              Published Sites ({sites.length})
            </h2>

            {sites.length === 0 ? (
              <p className="mt-4 text-xs leading-relaxed text-[#5C534A]">
                No client sites yet. Enter a link name like <strong>riya-arjun</strong>, pick a design, and click <strong>Save and publish</strong>.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#EFE9DE]">
                {sites.map((s) => {
                  const selected = s.slug === activeSite?.slug;
                  return (
                    <li
                      key={s.slug}
                      className={`py-3 ${selected ? 'rounded-xl bg-[#FAF8F5] px-2.5 -mx-2.5' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs font-bold text-[#5C111E]">
                            /i/{s.slug}
                          </p>
                          <p className="truncate text-[11px] text-[#5C534A]">
                            {designName(s.design)}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <Link
                            href={`/admin/clients?slug=${encodeURIComponent(s.slug)}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DED2] bg-white text-[#1F1A17] hover:bg-[#F4EFE7]"
                            title="Edit JSON details"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={`/i/${s.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DED2] bg-white text-[#5C534A] hover:bg-[#F4EFE7]"
                            title="Open live site"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <form action={remove}>
                            <input type="hidden" name="slug" value={s.slug} />
                            <button
                              type="submit"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DED2] bg-white text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                              title={`Delete /i/${s.slug}`}
                              aria-label={`Delete /i/${s.slug}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </form>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>

        {/* Create / Edit Form */}
        <section className="lg:col-span-8">
          <form
            action={save}
            key={`${activeSite?.slug ?? 'new'}-${activeSite?.updated_at ?? ''}`}
            className="flex flex-col gap-4 rounded-2xl border border-[#E5DED2] bg-white p-6 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                {activeSite ? `Editing /i/${activeSite.slug}` : 'Create a Client Site'}
              </h2>
              {activeSite && (
                <a
                  href={`/i/${activeSite.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C7A8] bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#5C111E] hover:bg-[#EFE9DE]"
                >
                  Open /i/{activeSite.slug} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6828]">
                  Link name (slug)
                </span>
                <input
                  name="slug"
                  required
                  pattern="[a-z0-9\-]+"
                  placeholder="e.g. riya-arjun"
                  defaultValue={activeSite?.slug}
                  className="h-11 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 font-mono text-sm outline-none focus:border-[#5C111E]"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6828]">
                  Flagship / Signature Design
                </span>
                <select
                  name="design"
                  defaultValue={activeSite?.design ?? 'udaipur'}
                  className="h-11 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm font-medium outline-none focus:border-[#5C111E]"
                >
                  {designOptions.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.tier})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6828]">
                Details JSON (leave empty first to auto-seed from the design&apos;s sample; partial overrides are safely merged)
              </span>
              <textarea
                name="data"
                rows={18}
                placeholder='{"bride": "Riya", "groom": "Arjun", "coupleDisplay": "Riya & Arjun"}'
                defaultValue={activeSite ? JSON.stringify(activeSite.data, null, 2) : ''}
                className="block w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] p-3 font-mono text-xs leading-relaxed outline-none focus:border-[#5C111E]"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#5C111E] px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F8E29E] shadow-xs transition hover:bg-[#460B16] cursor-pointer"
              >
                Save and publish
              </button>
              <span className="text-xs text-[#5C534A]">
                Guests view only their URL — master Edit buttons are automatically hidden on <code className="font-mono">/i/*</code>.
              </span>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
