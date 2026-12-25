-- Starter demo seed (4 invitations, one per event category)
-- Run after 0001_initial_schema.sql

insert into public.invitations (
  id, slug, category, status, master_theme, motif_style, default_locale, supported_locales,
  localized_content, og_config, published_at
) values
(
  '11111111-1111-4111-8111-111111111101',
  'aarav-and-meera',
  'wedding',
  'published',
  'minimalist-luxury',
  'minimal-frame',
  'en',
  array['en', 'hi', 'bn'],
  '{
    "en": {
      "eyebrow": "Together with their families",
      "title": "Aarav & Meera",
      "subtitle": "Cordially invite you to celebrate their wedding festivities",
      "host_line": "Hosted with love by the Sharma & Sen Families",
      "welcome_note": "Your presence and blessings are the greatest gift as we begin our next chapter together.",
      "date_summary": "December 12–14, 2026 • Kolkata"
    },
    "hi": {
      "eyebrow": "परिवार सहित सादर आमंत्रण",
      "title": "आरव एवं मीरा",
      "subtitle": "के शुभ विवाह उत्सव में पधारने का स्नेहभरा निमंत्रण",
      "host_line": "शर्मा एवं सेन परिवार की ओर से सस्नेह आमंत्रित",
      "welcome_note": "इस नए अध्याय की शुरुआत में आपका आशीर्वाद और उपस्थिति हमारे लिए अमूल्य है।",
      "date_summary": "12–14 दिसंबर 2026 • कोलकाता"
    },
    "bn": {
      "eyebrow": "সপরিবারে সাদর আমন্ত্রণ",
      "title": "আরভ ও মীরা",
      "subtitle": "এর শুভ বিবাহ অনুষ্ঠানে আপনার উপস্থিতি একান্ত কাম্য",
      "host_line": "শর্মা ও সেন পরিবারের সাদর আমন্ত্রণ",
      "welcome_note": "আমাদের নতুন জীবনের সূচনায় আপনার আশীর্বাদ ও উপস্থিতি সবচেয়ে বড় উপহার।",
      "date_summary": "১২–১৪ ডিসেম্বর ২০২৬ • কলকাতা"
    }
  }'::jsonb,
  '{"custom_tagline": "Wedding Celebration • Kolkata", "show_date_badge": true, "show_motif": true}'::jsonb,
  now()
)
on conflict (slug) do nothing;
