import { UDAIPUR_DATA } from '@/lib/udaipur/data';
import { PHULKARI_DATA } from '@/lib/phulkari/data';
import { SIGNATURE_THEMES } from '@/lib/signature-themes/registry';

export function defaultData(design: string): object | undefined {
  if (design === 'udaipur') return UDAIPUR_DATA;
  if (design === 'phulkari') return PHULKARI_DATA;
  return SIGNATURE_THEMES.find((t) => `signature:${t.slug}` === design);
}
