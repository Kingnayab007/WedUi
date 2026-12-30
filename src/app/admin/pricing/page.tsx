import { DESIGNS } from '@/lib/catalog/tiers';
import { getEffectiveListings } from '@/lib/catalog/pricing-store';
import { PricingManagerClient } from '@/components/admin/PricingManagerClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Manage Pricing',
};

export default async function AdminPricingPage() {
  const initialListings = await getEffectiveListings();
  return (
    <PricingManagerClient designs={DESIGNS} initialListings={initialListings} />
  );
}
