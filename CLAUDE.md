# Innie: project instructions

Innie is a psychology-inspired self-discovery web app. It helps adults explore their emotions, behaviour, values and identity through guided journaling, visual association, emotional sorting, interactive stories, pattern recognition and an abstract companion.

Brand statement: **Human. Undefined.** Tagline: **A personal interface for self-discovery.**

Read `docs/PRODUCT.md` before product or UX decisions.

## Stack

- Next.js App Router (this version has breaking changes; read `node_modules/next/dist/docs/` before writing Next code)
- React, TypeScript (strict), Tailwind CSS v4
- Supabase for auth and database (`@supabase/ssr`)
- Lucide icons, hand-written SVG and CSS animation
- Deployed on Vercel. Mobile-first, installable PWA later.

## Commands

- `npm run dev`: local server
- `npm run lint`, `npx tsc --noEmit`, `npm run build`: must all pass before a PR

## Design system

- All colours, fonts, radii and motion are tokens in `src/app/globals.css` (`@theme`). Never hard-code hex values in components. Use `bg-canvas`, `text-ink`, `text-ink-soft`, `border-line`, `bg-primary`, `font-display`, `font-mono`, etc.
- Reusable primitives live in `src/components/ui/`. Prefer them over ad-hoc markup.
- Palette: canvas #F7F8F5, surface #E4EBE6, muted #A9BDB2, primary #194D3B, ink #15201C, accent #B9D6E5.
- Fonts: Space Grotesk (display), Inter (body), IBM Plex Mono (technical labels).
- Thin borders, restrained radii (max 12px), no heavy shadows or gradients, no 3D, no dark cyberpunk look, no pastel wellness look.
- Text contrast must meet WCAG AA. Use `ink-soft` for secondary text, never `muted` for text.
- Every interactive element must be keyboard reachable with a visible focus ring (provided globally).
- Animation is slow and calm. Respect `prefers-reduced-motion` (handled globally; keep new animations inside that rule).

## Product rules (non-negotiable)

- Innie is a self-reflection tool, not a therapist or diagnostic app.
- Never diagnose, claim to uncover repressed memories, infer trauma from images, or assign fixed psychological identities.
- Every exercise can be skipped without penalty. No streaks, guilt prompts, emotional health scores, or forced disclosure.
- The companion never deteriorates from inactivity and never represents a mental-health score.
- Atlas only shows patterns the user has explicitly confirmed.
- Privacy and user control are mandatory: data export and deletion must be designed in before real data is stored.

## Data and security

- Use only fictional sample data in code, mocks, tests and screenshots.
- Never commit `.env*` files or keys. `.env.example` is the only env file in git. Only publishable (anon) Supabase keys may reach the browser. Never add a service-role key to this repo.
- Protect personal data with Supabase Row Level Security. Any table must have RLS enabled before it is used.
- Server-only modules must import `server-only`.
- Auth lives in `src/lib/supabase/` (browser client, server client, proxy session refresh). Keep the existing architecture: `src/proxy.ts` refreshes sessions, `/auth/callback` exchanges sign-in links, `/login` sends them.
- The app runs without Supabase configured (for UI work on mock data). Keep that working.

## Code conventions

- Server Components by default. Add `"use client"` only where state or browser APIs are needed.
- Path alias `@/` maps to `src/`.
- Keep mock data in `src/lib/mock/`. Keep copy in plain, calm, non-clinical language.
- Do not add AI analysis or complex database features unless the product brief asks for them.

## Git

- Work on feature branches and open a pull request for review. Do not merge your own PR.
