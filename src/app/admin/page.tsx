import { listInvitations } from '@/lib/data/repository';
import { InvitationsDirectory } from '@/components/admin/InvitationsDirectory';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Dashboard',
};

export default async function AdminDashboardPage() {
  const invitations = await listInvitations();
  return <InvitationsDirectory initialInvitations={invitations} />;
}
