import type { Metadata } from 'next';
import { ROYAL_WEDDING_CONFIG } from '@/lib/royal-wedding/config';
import { RoyalInvitationExperience } from '@/components/royal/RoyalInvitationExperience';

export const metadata: Metadata = {
  title: `${ROYAL_WEDDING_CONFIG.coupleDisplay} — Royal Wedding Invitation`,
  description: `${ROYAL_WEDDING_CONFIG.subtitle} • ${ROYAL_WEDDING_CONFIG.saveTheDate.dateDisplay} • ${ROYAL_WEDDING_CONFIG.venue.name}`,
  openGraph: {
    title: `${ROYAL_WEDDING_CONFIG.coupleDisplay} — Royal Wedding Invitation`,
    description: `${ROYAL_WEDDING_CONFIG.saveTheDate.dateDisplay} • ${ROYAL_WEDDING_CONFIG.saveTheDate.city}`,
    type: 'website',
  },
};

export default function RoyalWeddingPage() {
  return <RoyalInvitationExperience />;
}
