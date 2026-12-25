import { InvitationBuilder } from '@/components/admin/InvitationBuilder';
import { getTemplateById } from '@/lib/templates/catalog';
import { buildGoogleFontsUrl } from '@/lib/templates/fonts';
import type { InvitationFormValues } from '@/types/invitation';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Create Invitation',
};

export default async function NewInvitationPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const { template: templateId } = await searchParams;
  const tpl = templateId ? getTemplateById(templateId) : undefined;

  if (!tpl) {
    return <InvitationBuilder mode="create" />;
  }

  const slugBase = tpl.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);
  const uniqueSlug = `${slugBase}-${Math.floor(100 + Math.random() * 899)}`;
  const fontsUrl = buildGoogleFontsUrl([tpl.fontPairing]) ?? undefined;

  const baseDate = new Date('2027-02-14T12:00:00.000Z');

  const initialFormValues: InvitationFormValues = {
    slug: uniqueSlug,
    category: tpl.category,
    status: 'draft',
    master_theme: tpl.masterTheme,
    hero_image_url: '',
    motif_style: tpl.baseMotifStyle,
    tradition: undefined,
    custom_tokens: {
      bg_page: tpl.palette.bgPage,
      bg_surface: tpl.palette.bgSurface,
      bg_elevated: tpl.palette.bgElevated.startsWith('#') ? tpl.palette.bgElevated : undefined,
      text_primary: tpl.palette.textPrimary,
      text_secondary: tpl.palette.textSecondary,
      accent_primary: tpl.palette.accentPrimary,
      text_on_accent: tpl.palette.textOnAccent,
      border_subtle: tpl.palette.borderSubtle,
      display_font: tpl.fontPairing.displayCss,
      body_font: tpl.fontPairing.bodyCss,
      google_fonts_url: fontsUrl,
    },
    default_locale: 'en',
    supported_locales: ['en'],
    localized_content: {
      en: {
        eyebrow: tpl.sample.eyebrow,
        title: tpl.sample.title,
        subtitle: tpl.sample.subtitle,
        host_line: tpl.sample.hostLine,
        welcome_note: tpl.tagline,
        date_summary: tpl.sample.dateSummary,
      },
      hi: { eyebrow: '', title: '', subtitle: '', host_line: '', welcome_note: '', date_summary: '' },
      bn: { eyebrow: '', title: '', subtitle: '', host_line: '', welcome_note: '', date_summary: '' },
    },
    og_config: {
      custom_tagline: tpl.sample.eyebrow,
      show_date_badge: true,
      show_motif: true,
    },
    events: tpl.sample.events.map((ev, idx) => {
      const start = new Date(baseDate.getTime() + ev.dateOffsetDays * 24 * 60 * 60 * 1000);
      const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
      return {
        sort_order: idx,
        event_type: ev.event_type,
        start_at: start.toISOString(),
        end_at: end.toISOString(),
        timezone: 'Asia/Kolkata',
        venue_address: '',
        maps_url: '',
        contrast_preset: 'inherit',
        localized_details: {
          en: {
            title: ev.title,
            subtitle: '',
            venue_name: ev.venue,
            dress_code: ev.dressCode,
            notes: '',
          },
          hi: { title: '', subtitle: '', venue_name: '', dress_code: '', notes: '' },
          bn: { title: '', subtitle: '', venue_name: '', dress_code: '', notes: '' },
        },
      };
    }),
  };

  return (
    <InvitationBuilder
      mode="create"
      initialFormValues={initialFormValues}
      appliedTemplateName={`${tpl.name} (${tpl.fontPairing.displayFamily})`}
    />
  );
}
