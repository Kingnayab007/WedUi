import { listInvitations } from '@/lib/data/repository';
import { getEffectiveUdaipurData } from '@/lib/udaipur/store';
import { getEffectivePhulkariData } from '@/lib/phulkari/store';
import {
  listCustomizedSignatureSlugs,
  listEffectiveSignatureThemes,
} from '@/lib/signature-themes/store';
import {
  InvitationsDirectory,
  type EditableTemplateSummary,
} from '@/components/admin/InvitationsDirectory';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Dashboard',
};

export default async function AdminDashboardPage() {
  const [invitations, udaipur, phulkari, signatureThemes, customizedSlugs] =
    await Promise.all([
      listInvitations(),
      getEffectiveUdaipurData(),
      getEffectivePhulkariData(),
      listEffectiveSignatureThemes(),
      listCustomizedSignatureSlugs(),
    ]);

  const customizedSet = new Set(customizedSlugs);

  const flagshipTemplates: EditableTemplateSummary[] = [
    {
      id: 'udaipur-palace',
      title: 'Udaipur Palace',
      subtitle: `${udaipur.data.coupleDisplay} · ${udaipur.data.dateDisplay}`,
      tag: 'Flagship Watercolor',
      image: udaipur.data.images.hero,
      accent: '#6B4E4E',
      liveHref: '/udaipur-palace',
      editHref: '/udaipur-palace/edit',
      cloneHref: '/admin/invitations/new?template=udaipur-palace',
      customized: udaipur.isCustomized,
    },
    {
      id: 'phulkari-haveli',
      title: 'Phulkari Haveli',
      subtitle: `${phulkari.data.coupleDisplay} · ${phulkari.data.weddingDateDisplay}`,
      tag: 'Flagship Watercolor',
      image: phulkari.data.images.hero,
      accent: '#7B112D',
      liveHref: '/phulkari-haveli',
      editHref: '/phulkari-haveli/edit',
      cloneHref: '/admin/invitations/new?template=phulkari-haveli',
      customized: phulkari.isCustomized,
    },
  ];

  const signatureSummaries: EditableTemplateSummary[] = signatureThemes.map((t) => ({
    id: t.slug,
    title: t.name,
    subtitle: `${t.couple.display} · ${t.traditionLabel}`,
    tag: t.openingLabel,
    accent: t.palette.accentPrimary,
    surface: t.palette.bgSurface,
    liveHref: `/signature-themes/${t.slug}`,
    editHref: `/signature-themes/${t.slug}/edit`,
    cloneHref: `/admin/invitations/new?template=signature:${encodeURIComponent(t.slug)}`,
    customized: customizedSet.has(t.slug),
  }));

  return (
    <InvitationsDirectory
      initialInvitations={invitations}
      flagshipTemplates={flagshipTemplates}
      signatureTemplates={signatureSummaries}
    />
  );
}
