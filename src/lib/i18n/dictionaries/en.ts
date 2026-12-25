export interface UiDictionary {
  localeName: string;
  shortLabel: string;
  htmlLang: string;
  intlLocale: string;
  viewSchedule: string;
  eventSchedule: string;
  dressCode: string;
  notes: string;
  getDirections: string;
  addToCalendar: string;
  googleCalendar: string;
  appleOutlookIcs: string;
  downloadAllEvents: string;
  shareInvitation: string;
  linkCopied: string;
  backToTop: string;
  hostedBy: string;
  eventConcludedTitle: string;
  eventConcludedBody: string;
  draftPreviewBanner: string;
  noEventsScheduled: string;
}

export const enDictionary: UiDictionary = {
  localeName: 'English',
  shortLabel: 'EN',
  htmlLang: 'en',
  intlLocale: 'en-IN',
  viewSchedule: 'View Schedule',
  eventSchedule: 'Event Schedule',
  dressCode: 'Dress Code',
  notes: 'Note',
  getDirections: 'Get Directions',
  addToCalendar: 'Add to Calendar',
  googleCalendar: 'Google Calendar',
  appleOutlookIcs: 'Apple / Outlook (.ics)',
  downloadAllEvents: 'Save All Events (.ics)',
  shareInvitation: 'Share',
  linkCopied: 'Invitation link copied!',
  backToTop: 'Back to Top',
  hostedBy: 'Hosted By',
  eventConcludedTitle: 'This Event Has Concluded',
  eventConcludedBody:
    'Thank you to everyone who joined and made this celebration unforgettable. The schedule remains visible as a keepsake.',
  draftPreviewBanner: 'Draft Preview Mode — Not yet publicly visible',
  noEventsScheduled: 'Event schedule will be announced shortly.',
};
