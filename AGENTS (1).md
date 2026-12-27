<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project: AuraInvite (WedUi)

A freelance product: digital wedding invitations that customers choose by tier and community. The owner edits invitations now; customers will edit their own later.

Stack: Next.js App Router, React, TypeScript (strict), Tailwind v4, Supabase, Zod.

## The brief

Customers choose from many invitation templates that differ in transitions, effects, fonts and religion-specific format. Udaipur Palace and Phulkari Haveli are the reference designs; add many more of that kind, based on customer demand. The range must scale from simple to premium choices, sorted by experience, demand and facilities.

## Built so far

- 108 templates from shared layouts, 10 cultural themes, 3 immersive sites (Royal Palace, Udaipur Palace, Phulkari Haveli), admin studio
- With the patch (applied & integrated): admin protection, tier and community selection (`/collections`), per-couple links (`/i/[slug]`, edited at `/admin/clients`) with deep merging and hidden master `Edit` links for Udaipur, Phulkari and the cultural themes
- Per-couple RSVPs (`feat/per-couple-rsvps`): `0004_rsvps.sql` migration with RLS keyed by `invitation_slug`, dual-mode store (`src/lib/rsvps/store.ts`), Zod + honeypot + per-IP/slug rate limit + `requireAdmin()` in `/api/rsvp`, `invitationSlug` threaded through all 4 RSVP forms and `/i/[slug]`, admin invitation filter + CSV export
- Not done: customer accounts/roles, validated form editor (replacing JSON box in `/admin/clients`), remaining demo links audit, new designs, demand and facility filters. Royal Palace has no per-couple link yet
- Not verified: Supabase live execution (`0003_client_sites.sql` & `0004_rsvps.sql` need to be run in Supabase), authenticated browser UI screenshots

Inspect the code before relying on this list, and update it after each task.

## Sorting the catalogue

Each design has one tier, one or more communities, a demand label and a list of facilities. Keep all of these in `src/lib/catalog/tiers.ts`.

**Experience** is the tier (see Tiers below).

**Demand** is shown as Popular, New or Made to order. Use Popular only when real order counts support it; the owner sets it. Build the most requested designs first.

**Facilities** are targets. Show one to customers only when it works on a per-couple link.

| Facility | Essential | Signature | Royal |
|---|---|---|---|
| Events, maps, calendar, share card | Yes | Yes | Yes |
| RSVP | Basic | With guest count | With guest list export |
| Opening ritual | No | Yes | Cinematic |
| Countdown and music | No | Optional | Yes |
| Photo gallery and couple story | No | Optional | Yes |
| Custom artwork | No | No | Yes |

## Ask before building

If any of these is unknown and affects the task, ask the owner first:
- which design or community is wanted next
- price and facilities of each tier
- languages needed
- who supplies photos, artwork and music

Ask short questions, then continue. When a redesign is needed, provide complete files or a patch and say how to apply it.

## Check before starting

Some of the items below need `wedui-update.patch`. If `src/lib/catalog/tiers.ts` is missing, stop and ask the owner to apply it.

- Tiers and communities: `src/lib/catalog/tiers.ts`
- Per-couple pages: `/i/[slug]`, edited at `/admin/clients`
- Selection page: `/collections`

## Rules

1. Work on one task at a time, on its own branch. Say which files you will change before changing them.
2. A design is a reusable skin. Never hardcode a couple's names, dates, venue or links in a component; take them as props.
3. Every write action and admin read calls an auth check on the server. Guests may only read one invitation and submit an RSVP.
4. Turn on Row Level Security for every new table. Add a new numbered migration; never edit an old one.
5. Validate all input with Zod.
6. Do not add a dependency, upgrade a package or delete a design without asking.
7. Never commit secrets or real guest data.

## Priorities, in order

1. **RSVPs per couple.** Supabase table keyed by invitation slug; admin filter and CSV export; spam limit on submit.
2. **Roles.** Separate admin from customer before any customer gets an account. A customer may edit only their own invitation.
3. **Validated form editor.** Replace the raw JSON box with fields and photo upload, with draft and publish.
4. **Demo links.** Buttons inside `/i/[slug]` must never lead to sample or editor pages.
5. **New designs.** See below.
6. **Polish.** Load speed, share cards for `/i/[slug]`, languages.

## Tiers

| Tier | Transitions and effects | Fonts |
|---|---|---|
| Essential | Simple reveal | One curated pairing per template |
| Signature | Opening ritual, scratch-to-reveal date | Pairing matched to the community |
| Royal | Cinematic opening, parallax, countdown, optional music | Custom display and script pairing |

## New designs

Build in this order: Lucknow Nawabi Mahal (Muslim), Goan seaside chapel (Christian), Varanasi Ghat (Hindu), Chettinad mansion (Hindu, South Indian).

Each design needs:
- its own palette, fonts, motif, opening transition and section layout, not a recolour of another design
- support for every event the couple lists, with no fixed ceremony names
- a registry entry with tier and community
- original or properly licensed art and music, with the source recorded

Treat community as a filter, not a fixed formula. Families differ, so ask the couple about:
- religious text and symbols (never generate scripture; use wording the family supplies)
- images of people or sacred figures
- alcohol or party content, kept apart from religious ceremony sections

## Quality bar

- Phone first: usable at 360 px wide.
- Respect `prefers-reduced-motion`; every opening animation can be skipped.
- Music starts only after a tap and can be muted.
- Text contrast meets WCAG AA; keyboard focus is visible.
- Hindi and Bengali text renders without missing characters. Ask before adding Urdu or Punjabi, since they need new fonts and Urdu needs right-to-left layout.

## Done means

- `npm run typecheck` and `npm run build` pass.
- You opened the changed pages at phone and desktop widths.
- You tested that a logged-out visitor cannot write or list private data.
- README is updated if routes, setup or environment variables changed.
- You report what you changed, what you tested and what is left. Never claim a check you did not run.
