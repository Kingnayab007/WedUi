import { RsvpDashboardClient } from '@/components/admin/RsvpDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'RSVP Dashboard',
};

export default function AdminRsvpsPage() {
  return <RsvpDashboardClient />;
}
