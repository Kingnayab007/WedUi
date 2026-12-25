import { notFound } from 'next/navigation';
import { getInvitationById } from '@/lib/data/repository';
import { InvitationBuilder } from '@/components/admin/InvitationBuilder';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Invitation',
};

export default async function EditInvitationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invitation = await getInvitationById(id);
  if (!invitation) {
    notFound();
  }

  return <InvitationBuilder mode="edit" initialInvitation={invitation} />;
}
