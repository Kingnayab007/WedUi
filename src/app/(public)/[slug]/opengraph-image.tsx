import { OG_IMAGE_SIZE, renderInvitationOgImage } from '@/lib/og/render-card';

export const runtime = 'nodejs';
export const alt = 'AuraInvite Digital Invitation Preview';
export const size = OG_IMAGE_SIZE;
export const contentType = 'image/png';

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderInvitationOgImage(slug);
}
