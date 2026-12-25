import type {
  LocaleCode,
  LocalizedEventDetails,
  LocalizedHeroContent,
} from '@/types/invitation';
import { LOCALE_CODES } from '@/types/invitation';
import { enDictionary, type UiDictionary } from './dictionaries/en';
import { hiDictionary } from './dictionaries/hi';
import { bnDictionary } from './dictionaries/bn';

export const DICTIONARIES: Record<LocaleCode, UiDictionary> = {
  en: enDictionary,
  hi: hiDictionary,
  bn: bnDictionary,
};

export function getDictionary(locale: LocaleCode): UiDictionary {
  return DICTIONARIES[locale] ?? enDictionary;
}

export function isValidLocale(value?: string | null): value is LocaleCode {
  return Boolean(value && (LOCALE_CODES as readonly string[]).includes(value));
}

export function resolveActiveLocale(
  requestedLocale: string | null | undefined,
  supportedLocales: LocaleCode[],
  defaultLocale: LocaleCode
): LocaleCode {
  if (isValidLocale(requestedLocale) && supportedLocales.includes(requestedLocale)) {
    return requestedLocale;
  }
  if (supportedLocales.includes(defaultLocale)) {
    return defaultLocale;
  }
  return supportedLocales[0] ?? 'en';
}

export function resolveLocalizedText<T extends Record<string, string | undefined>>(
  map: Partial<Record<LocaleCode, Partial<T>>> | undefined,
  field: keyof T,
  activeLocale: LocaleCode,
  fallbackLocale: LocaleCode = 'en'
): string {
  if (!map) return '';
  const activeVal = map[activeLocale]?.[field];
  if (typeof activeVal === 'string' && activeVal.trim().length > 0) return activeVal;

  const fallbackVal = map[fallbackLocale]?.[field];
  if (typeof fallbackVal === 'string' && fallbackVal.trim().length > 0) return fallbackVal;

  for (const code of LOCALE_CODES) {
    const val = map[code]?.[field];
    if (typeof val === 'string' && val.trim().length > 0) return val;
  }
  return '';
}

export function resolveHeroContent(
  content: Partial<Record<LocaleCode, Partial<LocalizedHeroContent>>>,
  activeLocale: LocaleCode,
  fallbackLocale: LocaleCode = 'en'
): LocalizedHeroContent {
  return {
    eyebrow: resolveLocalizedText(content, 'eyebrow', activeLocale, fallbackLocale),
    title: resolveLocalizedText(content, 'title', activeLocale, fallbackLocale) || 'Untitled Invitation',
    subtitle: resolveLocalizedText(content, 'subtitle', activeLocale, fallbackLocale),
    host_line: resolveLocalizedText(content, 'host_line', activeLocale, fallbackLocale),
    welcome_note: resolveLocalizedText(content, 'welcome_note', activeLocale, fallbackLocale),
    date_summary: resolveLocalizedText(content, 'date_summary', activeLocale, fallbackLocale),
  };
}

export function resolveEventDetails(
  details: Partial<Record<LocaleCode, Partial<LocalizedEventDetails>>>,
  activeLocale: LocaleCode,
  fallbackLocale: LocaleCode = 'en'
): LocalizedEventDetails {
  return {
    title: resolveLocalizedText(details, 'title', activeLocale, fallbackLocale) || 'Event',
    subtitle: resolveLocalizedText(details, 'subtitle', activeLocale, fallbackLocale),
    venue_name: resolveLocalizedText(details, 'venue_name', activeLocale, fallbackLocale),
    dress_code: resolveLocalizedText(details, 'dress_code', activeLocale, fallbackLocale),
    notes: resolveLocalizedText(details, 'notes', activeLocale, fallbackLocale),
  };
}

export function formatEventDateTime(
  startIso: string,
  endIso: string | null | undefined,
  timezone: string,
  locale: LocaleCode
): { dateLabel: string; timeLabel: string; tzShort: string } {
  const dict = getDictionary(locale);
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime())) {
    return { dateLabel: 'TBA', timeLabel: '', tzShort: '' };
  }

  const safeTz = timezone || 'Asia/Kolkata';

  let dateLabel = '';
  let startTime = '';
  let tzShort = '';

  try {
    dateLabel = new Intl.DateTimeFormat(dict.intlLocale, {
      timeZone: safeTz,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(start);

    startTime = new Intl.DateTimeFormat(dict.intlLocale, {
      timeZone: safeTz,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(start);

    const tzPart = new Intl.DateTimeFormat('en-US', {
      timeZone: safeTz,
      timeZoneName: 'short',
    })
      .formatToParts(start)
      .find((p) => p.type === 'timeZoneName');
    tzShort = tzPart?.value ?? safeTz;
  } catch {
    dateLabel = start.toDateString();
    startTime = start.toLocaleTimeString();
    tzShort = safeTz;
  }

  let timeLabel = startTime;
  if (endIso) {
    const end = new Date(endIso);
    if (!Number.isNaN(end.getTime())) {
      try {
        const endTime = new Intl.DateTimeFormat(dict.intlLocale, {
          timeZone: safeTz,
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(end);
        timeLabel = `${startTime} – ${endTime}`;
      } catch {
        timeLabel = startTime;
      }
    }
  }

  return { dateLabel, timeLabel, tzShort };
}

export const CATEGORY_LABELS: Record<string, string> = {
  wedding: 'Wedding',
  milestone: 'Milestone',
  social_festive: 'Social & Festive',
  corporate: 'Corporate',
};

export const STATUS_LABELS: Record<string, string> = {
  draft: 'Draft',
  published: 'Published',
  archived: 'Archived',
};
