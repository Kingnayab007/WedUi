AuraInvite upgrade brief (for Claude in VS Code)

Repo: Next.js 16, React 19, TypeScript, Tailwind v4, Supabase. Read README.md and aurainvite-docs/ first. Visual reference: the "AuraInvite wedding template collection" design (export it as HTML and add it to design-reference/).

Rules
One phase per session. Show a plan first, then code, then run npm run typecheck and npm run build.
Reuse existing components (e.g. ParallaxLayer, envelope, door and curtain openings). Do not rewrite Udaipur or Phulkari.
Animate only transform and opacity. Respect prefers-reduced-motion. Test at 390px width.
No deity imagery on Sikh or Muslim designs. Have religious text checked by the client.
Phase 1: one religion list

src/types/invitation.ts (TRADITIONS) and src/lib/signature-themes/registry.ts (CulturalTradition) differ (muslim vs islamic, sikh missing from one). Make one shared list, keep region (South Indian, Bengali) as a separate field, and migrate stored data and Supabase constraints.

Phase 2: tiers

Add tier: 'essential' | 'signature' | 'royal' | 'bespoke' and a feature map:

essential: one page, fade, one language, map, calendar
signature: + envelope/curtain, multi-event, RSVP, music
royal: + 3D door intro, parallax, three languages, RSVP dashboard and CSV
bespoke: + custom art, custom domain Enforce features on the server, not only in the UI. Filter the gallery by religion and tier.
Phase 3: visuals
Color blocking: full-width sections in maroon #7B112D, emerald #0F4C45, marigold #D98C21, ivory #FBF6EC.
Depth: background, mid (arches), foreground (card), each with its own shadow and parallax speed.
3D invitation suite: layered card with CSS preserve-3d; use react-three-fiber only if a real modelled object is wanted, lazy-loaded with a static fallback.
Scroll parallax: CSS animation-timeline: view() or the existing ParallaxLayer.
Cinematic light: one radial key light per hero, soft vignette, warm rim shadow.
Phase 4: new designs, one at a time

Kashi Ghat, Sarovar Dawn, Noor Mahal, Stained Glass, White Chapel, Chuppah Grove, Bodhi Courtyard, Jain Toran. Each is data (palette, fonts, motif, opening, tier), not a copied page.

Before selling

Change demo admin credentials, check image and music licences, add payments and a privacy notice for guest data.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
