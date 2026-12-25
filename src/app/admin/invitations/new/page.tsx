import { InvitationBuilder } from '@/components/admin/InvitationBuilder';
import { getTemplateById } from '@/lib/templates/catalog';
import { buildGoogleFontsUrl } from '@/lib/templates/fonts';
import { getEffectiveUdaipurData } from '@/lib/udaipur/store';
import { getEffectivePhulkariData } from '@/lib/phulkari/store';
import { getEffectiveSignatureTheme } from '@/lib/signature-themes/store';
import type { InvitationFormValues, Tradition } from '@/types/invitation';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Create Invitation',
};

function makeUniqueSlug(name: string): string {
  const slugBase = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);
  return `${slugBase || 'invitation'}-${Math.floor(100 + Math.random() * 899)}`;
}

function emptyLocale() {
  return {
    eyebrow: '',
    title: '',
    subtitle: '',
    host_line: '',
    welcome_note: '',
    date_summary: '',
  };
}

function emptyEventLocale() {
  return { title: '', subtitle: '', venue_name: '', dress_code: '', notes: '' };
}

function mapSignatureTradition(tradition: string): Tradition | undefined {
  if (tradition === 'hindu') return 'hindu';
  if (tradition === 'islamic') return 'muslim';
  if (tradition === 'christian') return 'christian';
  return undefined;
}

export default async function NewInvitationPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const { template: templateId } = await searchParams;

  if (!templateId) {
    return <InvitationBuilder mode="create" />;
  }

  // Flagship Preset 1: Udaipur Palace (Watercolor & Wax Seal)
  if (templateId === 'udaipur-palace') {
    const { data } = await getEffectiveUdaipurData();
    const baseMs = new Date(data.weddingDateIso).getTime() || Date.parse('2027-02-14T12:30:00.000Z');
    const initialFormValues: InvitationFormValues = {
      slug: makeUniqueSlug(`${data.coupleDisplay}-udaipur`),
      category: 'wedding',
      status: 'draft',
      master_theme: 'minimalist-luxury',
      hero_image_url: data.images.hero,
      motif_style: 'arch',
      tradition: 'hindu',
      custom_tokens: {
        bg_page: '#F5EFE4',
        bg_surface: '#FCF8F1',
        bg_elevated: '#F3E7E4',
        text_primary: '#3D2E2C',
        text_secondary: '#6B4E4E',
        accent_primary: '#6B4E4E',
        text_on_accent: '#FCF8F1',
        border_subtle: '#C9AD76',
        display_font: '"Pinyon Script", "Cormorant Garamond", cursive',
        body_font: '"Manrope", system-ui, sans-serif',
        google_fonts_url:
          'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Pinyon+Script&family=Manrope:wght@400;500;600&display=swap',
      },
      default_locale: 'en',
      supported_locales: ['en'],
      localized_content: {
        en: {
          eyebrow: data.eyebrow,
          title: data.coupleDisplay,
          subtitle: data.pleasureLine,
          host_line: data.venue.name,
          welcome_note: data.rsvpDeadline,
          date_summary: data.dateAndCity,
        },
        hi: emptyLocale(),
        bn: emptyLocale(),
      },
      og_config: {
        custom_tagline: data.invitationLine,
        show_date_badge: true,
        show_motif: true,
      },
      events: data.events.map((ev, idx) => {
        const offsetDays = idx - (data.events.length - 1);
        const start = new Date(baseMs + offsetDays * 24 * 60 * 60 * 1000);
        const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
        return {
          sort_order: idx,
          event_type: ev.id,
          start_at: start.toISOString(),
          end_at: end.toISOString(),
          timezone: 'Asia/Kolkata',
          venue_address: data.venue.address,
          maps_url: data.venue.mapsUrl,
          contrast_preset: 'inherit',
          localized_details: {
            en: {
              title: ev.title,
              subtitle: ev.eyebrow,
              venue_name: ev.where,
              dress_code: ev.wear,
              notes: ev.blurb,
            },
            hi: emptyEventLocale(),
            bn: emptyEventLocale(),
          },
        };
      }),
    };

    return (
      <InvitationBuilder
        mode="create"
        initialFormValues={initialFormValues}
        appliedTemplateName="Udaipur Palace (Watercolor & Wax Seal)"
      />
    );
  }

  // Flagship Preset 2: Phulkari Haveli (Punjabi Sikh Heirloom)
  if (templateId === 'phulkari-haveli') {
    const { data } = await getEffectivePhulkariData();
    const baseMs = new Date(data.weddingDateIso).getTime() || Date.parse('2027-02-20T04:00:00.000Z');
    const initialFormValues: InvitationFormValues = {
      slug: makeUniqueSlug(`${data.coupleDisplay}-phulkari`),
      category: 'wedding',
      status: 'draft',
      master_theme: 'royal-traditional',
      hero_image_url: data.images.hero,
      motif_style: 'floral',
      tradition: undefined,
      custom_tokens: {
        bg_page: '#FBF2DF',
        bg_surface: '#FEF9ED',
        bg_elevated: '#FCE8CE',
        text_primary: '#3D1A1F',
        text_secondary: '#5C3B3E',
        accent_primary: '#7B112D',
        text_on_accent: '#FFFDF7',
        border_subtle: '#E2C17A',
        display_font: '"Cormorant Garamond", Georgia, serif',
        body_font: '"Plus Jakarta Sans", system-ui, sans-serif',
        google_fonts_url:
          'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
      },
      default_locale: 'en',
      supported_locales: ['en'],
      localized_content: {
        en: {
          eyebrow: 'The Wedding Of',
          title: data.coupleDisplay,
          subtitle: data.tagline,
          host_line: data.families.closingLine,
          welcome_note: data.rsvpBy,
          date_summary: `${data.weddingDateDisplay} · ${data.city}`,
        },
        hi: emptyLocale(),
        bn: emptyLocale(),
      },
      og_config: {
        custom_tagline: data.tagline,
        show_date_badge: true,
        show_motif: true,
      },
      events: data.events.map((ev, idx) => {
        const start = new Date(baseMs + (idx - 3) * 24 * 60 * 60 * 1000);
        const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
        return {
          sort_order: idx,
          event_type: ev.id,
          start_at: start.toISOString(),
          end_at: end.toISOString(),
          timezone: 'Asia/Kolkata',
          venue_address: data.venueFull,
          maps_url: ev.mapsUrl,
          contrast_preset: 'inherit',
          localized_details: {
            en: {
              title: ev.title,
              subtitle: ev.roman,
              venue_name: ev.where,
              dress_code: ev.wear,
              notes: ev.description,
            },
            hi: emptyEventLocale(),
            bn: emptyEventLocale(),
          },
        };
      }),
    };

    return (
      <InvitationBuilder
        mode="create"
        initialFormValues={initialFormValues}
        appliedTemplateName="Phulkari Haveli (Punjabi Sikh Heirloom)"
      />
    );
  }

  // Signature Cultural Theme Preset: ?template=signature:<slug>
  if (templateId.startsWith('signature:')) {
    const sigSlug = templateId.slice('signature:'.length);
    const result = await getEffectiveSignatureTheme(sigSlug);
    if (result) {
      const { theme } = result;
      const fontsUrl = buildGoogleFontsUrl([theme.fontPairing]) ?? undefined;
      const initialFormValues: InvitationFormValues = {
        slug: makeUniqueSlug(`${theme.couple.display}-${theme.slug}`),
        category: 'wedding',
        status: 'draft',
        master_theme: theme.isDark ? 'modern-dark' : 'royal-traditional',
        hero_image_url: theme.galleryCaptions[0]?.url ?? '',
        motif_style:
          theme.motif === 'arch-jali'
            ? 'arch'
            : theme.motif === 'floral' || theme.motif === 'botanical'
            ? 'floral'
            : theme.motif === 'minimal-frame'
            ? 'minimal-frame'
            : 'geometric',
        tradition: mapSignatureTradition(theme.tradition),
        custom_tokens: {
          bg_page: theme.palette.bgPage,
          bg_surface: theme.palette.bgSurface,
          bg_elevated: theme.palette.bgElevated.startsWith('#')
            ? theme.palette.bgElevated
            : undefined,
          text_primary: theme.palette.textPrimary,
          text_secondary: theme.palette.textSecondary,
          accent_primary: theme.palette.accentPrimary,
          text_on_accent: theme.palette.textOnAccent,
          border_subtle: theme.palette.borderSubtle,
          display_font: theme.fontPairing.displayCss,
          body_font: theme.fontPairing.bodyCss,
          google_fonts_url: fontsUrl,
        },
        default_locale: 'en',
        supported_locales: ['en'],
        localized_content: {
          en: {
            eyebrow: theme.blessing.translation || theme.blessing.script,
            title: theme.couple.display,
            subtitle: theme.couple.tagline,
            host_line: `${theme.families.brideParents} & ${theme.families.groomParents}`,
            welcome_note: theme.subtitle,
            date_summary: `${theme.venue.name} · ${theme.venue.address}`,
          },
          hi: emptyLocale(),
          bn: emptyLocale(),
        },
        og_config: {
          custom_tagline: theme.blessing.script,
          show_date_badge: true,
          show_motif: true,
        },
        events: theme.events.map((ev, idx) => ({
          sort_order: idx,
          event_type: ev.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          start_at: ev.startIso || '2027-02-14T12:00:00.000Z',
          end_at: ev.endIso || '2027-02-14T15:00:00.000Z',
          timezone: 'Asia/Kolkata',
          venue_address: theme.venue.address,
          maps_url: theme.venue.mapsUrl,
          contrast_preset: 'inherit',
          localized_details: {
            en: {
              title: ev.name,
              subtitle: ev.tagline,
              venue_name: ev.venue,
              dress_code: ev.dressCode,
              notes: `${ev.date} · ${ev.time}`,
            },
            hi: emptyEventLocale(),
            bn: emptyEventLocale(),
          },
        })),
      };

      return (
        <InvitationBuilder
          mode="create"
          initialFormValues={initialFormValues}
          appliedTemplateName={`${theme.name} (${theme.traditionLabel})`}
        />
      );
    }
  }

  // Standard 108 Gallery Template Preset
  const tpl = getTemplateById(templateId);

  if (!tpl) {
    return <InvitationBuilder mode="create" />;
  }

  const fontsUrl = buildGoogleFontsUrl([tpl.fontPairing]) ?? undefined;
  const baseDate = new Date('2027-02-14T12:00:00.000Z');

  const initialFormValues: InvitationFormValues = {
    slug: makeUniqueSlug(tpl.name),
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
      hi: emptyLocale(),
      bn: emptyLocale(),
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
          hi: emptyEventLocale(),
          bn: emptyEventLocale(),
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
