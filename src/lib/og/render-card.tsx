import { ImageResponse } from 'next/og';
import { getInvitationBySlug } from '@/lib/data/repository';
import { MASTER_THEMES } from '@/lib/themes/registry';
import { resolveActiveLocale, resolveHeroContent } from '@/lib/i18n';

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

export async function renderInvitationOgImage(
  slug: string,
  requestedLocale?: string | null
): Promise<ImageResponse> {
  const invitation = await getInvitationBySlug(slug, { includeDrafts: true });

  const theme = MASTER_THEMES[invitation?.master_theme ?? 'minimalist-luxury'];
  const tokens = theme.tokens;

  const activeLocale = invitation
    ? resolveActiveLocale(requestedLocale, invitation.supported_locales, invitation.default_locale)
    : 'en';

  const hero = invitation
    ? resolveHeroContent(invitation.localized_content, activeLocale, invitation.default_locale)
    : {
        eyebrow: 'AuraInvite',
        title: 'Digital Invitation',
        subtitle: 'Open link to view full schedule & venue details',
        date_summary: 'Responsive • Multi-Theme',
      };

  const tagline = invitation?.og_config?.custom_tagline || hero.eyebrow || 'You Are Invited';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: tokens.bgPage,
          padding: 40,
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Outer card framed cleanly with safe central 900x480 zone for WhatsApp crops */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: tokens.bgSurface,
            border: `2px solid ${tokens.accentPrimary}`,
            borderRadius: 20,
            padding: '56px 90px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 14,
              right: 14,
              bottom: 14,
              left: 14,
              border: `1px solid ${tokens.borderSubtle}`,
              borderRadius: 12,
              display: 'flex',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              maxWidth: 860,
              gap: 18,
            }}
          >
            <div
              style={{
                fontSize: 22,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: tokens.accentPrimary,
                fontFamily: 'sans-serif',
                fontWeight: 600,
              }}
            >
              {tagline}
            </div>

            <div
              style={{
                fontSize: hero.title.length > 26 ? 58 : 74,
                fontWeight: 700,
                color: tokens.textPrimary,
                lineHeight: 1.15,
              }}
            >
              {hero.title}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                marginTop: 6,
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 2,
                  backgroundColor: tokens.accentPrimary,
                  opacity: 0.5,
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  backgroundColor: tokens.accentPrimary,
                  transform: 'rotate(45deg)',
                }}
              />
              <div
                style={{
                  width: 90,
                  height: 2,
                  backgroundColor: tokens.accentPrimary,
                  opacity: 0.5,
                }}
              />
            </div>

            {hero.subtitle ? (
              <div
                style={{
                  fontSize: 26,
                  color: tokens.textSecondary,
                  fontFamily: 'sans-serif',
                  lineHeight: 1.4,
                  maxWidth: 720,
                }}
              >
                {hero.subtitle}
              </div>
            ) : null}

            {hero.date_summary ? (
              <div
                style={{
                  marginTop: 14,
                  padding: '12px 28px',
                  borderRadius: 999,
                  backgroundColor: tokens.bgElevated,
                  border: `1px solid ${tokens.borderSubtle}`,
                  color: tokens.textPrimary,
                  fontSize: 24,
                  fontFamily: 'sans-serif',
                  fontWeight: 600,
                }}
              >
                {hero.date_summary}
              </div>
            ) : null}
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 28,
              fontSize: 16,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: tokens.textSecondary,
              fontFamily: 'sans-serif',
              opacity: 0.75,
            }}
          >
            AuraInvite
          </div>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE
  );
}
