# Innie: product requirements

**Status:** Foundation (v0.1). Navigation, design system, companion and sign-in are in place. Exercises, journaling and pattern discovery are not built yet.

## Vision

Innie is a psychology-inspired interactive self-discovery application. It helps adults explore emotions, behavioural patterns, values and identity.

It combines:

- Guided journaling
- Visual association exercises
- Emotional sorting
- Interactive storytelling
- Pattern recognition the person confirms themselves
- An evolving abstract digital companion

**Brand statement:** Human. Undefined.
**Tagline:** A personal interface for self-discovery.

## Who it is for

Adults who want a calm, private space to reflect. They may be curious, not in crisis. The app should feel useful on a phone during a short break, and on a laptop during a longer session.

## Principles

1. **Reflection, not diagnosis.** Innie never labels people, scores them or claims to reveal hidden truths.
2. **User control.** Nothing becomes a "discovery" until the person confirms it. Every exercise is optional.
3. **No pressure.** No streaks, no guilt, no health scores, no forced disclosure.
4. **Privacy by design.** Personal data is protected by row-level security, can be exported, and can be deleted.
5. **Calm technology.** Generous whitespace, restrained motion, accessible contrast and full keyboard support.

## Navigation

| Destination | Purpose | Status |
| --- | --- | --- |
| **Self** (`/`) | Home, greeting, today's optional prompt, companion, recent reflections | Built with sample data |
| **Explore** (`/explore`) | Interactive psychological exercises, each skippable | Placeholder list |
| **Atlas** (`/atlas`) | Patterns and discoveries the person has confirmed | Placeholder with sample data |
| **Archive** (`/archive`) | Private journal and reflection history | Placeholder with sample data |

On small screens the navigation is a bottom bar. On wider screens it becomes a top bar.

## The companion

An abstract, procedurally drawn entity made of dots, lines and circles.

- It grows only when the person chooses to incorporate a quality or discovery.
- It never shrinks, fades or "suffers" from inactivity.
- It never represents mood, progress or mental health.
- Its motion is slow and stops when reduced motion is requested.

## Foundation scope (this release)

- Design tokens and reusable UI components
- Four navigation destinations
- Mobile-first home screen on fictional sample data
- Animated SVG companion
- Supabase authentication preserved and wired for email sign-in (magic link)
- PWA manifest and app icon

## Out of scope (later)

- AI analysis of any kind
- Journal writing and storage
- Exercise content and interactions
- Atlas pattern discovery flow
- Data export and account deletion (must ship before real personal data is stored)
- Offline support and service worker

## Success criteria for the foundation

- Lint, type check and production build all pass.
- Every destination is reachable by keyboard and screen reader.
- The home screen works at 360px width and at desktop width.
- No real personal data, secrets or environment files are in the repository.
