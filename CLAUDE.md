# Innie — repository instructions

Read `docs/PRODUCT.md`, `docs/DESIGN.md`, and `docs/EXPERIENCE.md` before implementing. `docs/research.pdf` is the original discovery report; `docs/moodboard.png` is the original visual reference (it uses the former name Endo). **Innie** is the current working name. Current prototype scope takes precedence over production ideas in the research.

## Role and scope
Act as a senior frontend engineer partnering with a senior UX designer. Build an exceptionally crafted, functional portfolio experiment for an AI Lab, not a production mental-health service. Prefer Next.js App Router, TypeScript, React, Tailwind CSS, Lucide icons, SVG and CSS motion. Deploy via GitHub and Vercel. No Supabase, authentication, external API, analytics, subscriptions or backend for the initial demo. Do not add dependencies without a concrete reason. Use compatible versions for the existing project; do not replace working configuration unnecessarily.

## Non-negotiable rules
- Use fictional sample content; prominently identify the experience as a portfolio prototype. No real sensitive entries should be solicited or stored. Use guided sample responses and in-memory UI state; reset on reload. Do not transmit reflections, write them to logs or persist them in browser storage.
- The app is not therapy or an assessment. Never infer trauma, mental health conditions, personality types or unconscious truths from answers, imagery, skips, timing or behaviour. Suggested themes must be clearly fictional or user-selected, not algorithmically inferred.
- Every exercise is optional, with a visible skip/exit. No streaks, scores for emotional health, disclosure rewards, creature deterioration or guilt. Companion changes must be optional, cosmetic and reversible.
- Keep the brand original; do not reproduce Severance/Lumon artwork, screens, dialogue or logos. The working name is not trademark-cleared.
- Prioritize keyboard navigation, semantic HTML, visible focus, readable contrast, screen-reader labels, reduced motion and responsive layouts. Use non-colour cues. Avoid interaction designs dependent on dragging, animation or sound.

## Engineering workflow
1. Inspect the repository and propose a brief implementation plan, route map and component structure before major work.
2. Implement a small vertical slice with reusable tokens and components. Keep scope tight.
3. Run lint, type checks, and production build using the project's configured commands. Test the complete flow and narrow/mobile and desktop layouts. Add targeted interaction tests where feasible.
4. Summarize changed files, decisions, test results and any remaining limitations. Do not claim tests passed unless executed. Do not push or merge without authorization; use a feature branch and PR when the environment permits.

## First task
Build the onboarding → visual association → guided sample reflection → suggested fictional theme → user-selected companion transformation journey, including a reset. Create the Self, Explore, Atlas and Archive navigation and populate them only with meaningful demo content. Use the product and design briefs for acceptance criteria. No live AI is required. Ask for feedback on the architecture and visual direction before expanding scope.
