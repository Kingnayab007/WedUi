import { SIGNATURE_THEMES } from '@/lib/signature-themes/registry';

export const COMMUNITIES = ['hindu', 'muslim', 'sikh', 'christian'] as const;
export const TIERS = ['essential', 'signature', 'royal'] as const;
export interface Design { id: string; name: string; tier: (typeof TIERS)[number]; communities: string[]; href: string }

const all = [...COMMUNITIES];
const signatureCommunities: Record<string, string[]> = {
  hindu: ['hindu'], regional: ['hindu'], islamic: ['muslim'], sikh: ['sikh'], christian: ['christian'], classic: all,
};

export const DESIGNS: Design[] = [
  { id: 'templates', name: '108 classic templates', tier: 'essential', communities: all, href: '/templates' },
  ...SIGNATURE_THEMES.map((t): Design => ({
    id: `signature:${t.slug}`, name: t.name, tier: 'signature',
    communities: signatureCommunities[t.tradition] ?? all, href: `/signature-themes/${t.slug}`,
  })),
  { id: 'udaipur', name: 'Udaipur Palace', tier: 'royal', communities: ['hindu'], href: '/udaipur-palace' },
  { id: 'phulkari', name: 'Phulkari Haveli', tier: 'royal', communities: ['sikh'], href: '/phulkari-haveli' },
  { id: 'royal', name: 'Royal Palace', tier: 'royal', communities: ['hindu'], href: '/royal-wedding' },
];
