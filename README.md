# Innie

**Human. Undefined.** A personal interface for self-discovery.

A portfolio prototype for an AI Lab. Sample content only. There is no sign-in, backend or live AI, and nothing is saved after a visit.

## See the prototype

You need Node.js 20.9 or newer and git.

```bash
git clone https://github.com/neerajshyamasunder/Innie.git
cd Innie
git checkout feature/app-foundation
npm install
npm run dev
```

Open http://localhost:3000 in a browser. Narrow the window to about 360px to see the phone layout.

To check the production build instead:

```bash
npm run build && npm start
```

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Where things are

- `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/EXPERIENCE.md`: the product, design and experience briefs.
- `CLAUDE.md`: standing instructions for building in this repository.
- `src/lib/engine/flow.ts`: the branching engine (pure and deterministic).
- `src/lib/demo/flows.ts`: the curated question flows for each exercise.
- `src/lib/demo/observations.ts`: the fixed rules behind the simulated observations.
- `src/lib/demo/store.tsx`: the in-memory visit state. Nothing is written to browser storage.
- `src/components/companion/companion.tsx`: the procedural SVG companion.
