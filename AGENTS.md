# FOLIO 26 — Agent Operating Instructions

This repository contains the source code for **FOLIO 26**, a bespoke multidisciplinary designer and creative developer portfolio for **Aditya Sharma**.

All agents and contributors working on this project must adhere to the following principles, architecture truths, and quality bars:

---

## 1. Core Mandate: Best-in-Class UI/UX & AX

- **UI/UX First (User Experience)**: Always make the best decision for the human experiencing the site. Technical convenience must never compromise visual craft, motion feel, responsiveness, or accessibility.
  - Protect perceived performance: never trap visitors in overly long splash/loader locks, and pause off-screen WebGL/rAF/timer loops when scrolled past their section.
  - Ensure seamless navigation across pinned `ScrollTrigger` sections (no stuck fixed overlays, no scrubbed timeline `opacity` races, no layout shifts or horizontal overflow at `390px`, `768px`, or `1440px+`).
  - Maintain clear semantic structure (`id` landmarks, `aria-label`, `sr-only` headings, keyboard navigation) and strict `prefers-reduced-motion` support.
- **AX First (Agent Experience)**: Always make the best decision for future agents and contributors working in this repo. Keep the codebase legible, deterministic, and cheap to reason about.
  - Keep a **single source of truth** for tokens, timings, and assets — remove dead code, duplicate files, and stale unused constants rather than leaving traps that mislead future sessions.
  - Keep files modular with clear responsibilities across `src/sections/`, `src/components/`, `src/context/`, `src/styles/`, and `src/lib/`.
  - Preserve deterministic QA/inspection hooks (such as `?skipLoader`, clean section `id`s, and `data-section` attributes).
  - Record non-obvious root causes, architectural choices, and rejected approaches with `trail note` when discovered.

---

## 2. Architecture & Site Structure

**FOLIO 26** is a strictly client-side, single-page continuous portfolio (`src/App.tsx`, no router) structured as **7 sequential full-viewport sections** wrapped in `SharedQueenProvider`:

1. **`01` Hero** (`#hero`, `src/sections/Hero.tsx` + `KineticHeadline.tsx` + `Queen3DCanvas.tsx`) — Kinetic condensed/script typography masked over a procedural 3D faceted Queen.
2. **`02` Creative Interlude** (`#creative-interlude`, `src/sections/CreativeInterlude.tsx`) — Pinned `ScrollTrigger` visual-poetry sequence sharing the 3D Queen via `SharedQueenContext`.
3. **`03` About** (`#about`, `src/sections/AboutPlaceholder.tsx`) — *Structural placeholder*
4. **`04` Selected Work** (`#work` / `#selected-work`, `src/sections/SelectedWorkPlaceholder.tsx`) — *Structural placeholder*
5. **`05` Other Works** (`#other-works`, `src/sections/OtherWorksPlaceholder.tsx`) — *Structural placeholder*
6. **`06` Skillset** (`#skillset`, `src/sections/SkillsetPlaceholder.tsx`) — *Structural placeholder*
7. **`07` Contact** (`#contact`, `src/sections/ContactPlaceholder.tsx`) — *Structural placeholder*

- **Opening Sequence**: `CircleReveal` + `SignatureLoader` (`Signature.tsx` using `opentype.js` + `Lastoria`), bypassable via `?skipLoader`.
- **Fixed Navigation**: `Navigation.tsx` (`z-40`) floating above Hero (`z-10`), Shared Queen (`z-20`), and downstream sections (`z-30`).

---

## 3. Visual Identity & Brand System

- **Core Palette** (`src/styles/globals.css`):
  - Background: `#090909` (`--color-background` / `bg-background`)
  - Surface / Elevated: `#121212` (`--color-surface`) / `#1A1A1A` (`--color-surface-elevated`)
  - Primary Text: `#FFFFFF` (`--color-foreground` / `text-foreground`)
  - Muted / Secondary: `#8E8E93` (`--color-muted`) and `#636366` (`--color-muted-dark`)
  - Borders / Separators: `#1F1F1F` (`--color-border`) and `#171717` (`--color-border-subtle`)
  - Crimson Accent: `#F00038` (target brand crimson used in Interlude & section indices; note `--color-accent` in `globals.css`, `CircleReveal`, and `KineticHeadline` currently still reference `#E40804` — prefer unifying via design tokens rather than introducing new reds).
- **Typography Tokens** (`src/styles/fonts.css` & `src/styles/globals.css`):
  - `Moara` (`--font-moara` / `font-moara`): Primary editorial display & body typography. *Single static weight file — avoid `font-bold` faux-bolding.*
  - `Bebas Neue` (`--font-bebas` / `font-bebas`): Hero kinetic headline condensed display font.
  - `Petit Formal Script` (`--font-petite-formal` / `font-petite-formal`): Hero kinetic letter-interruption alternate script.
  - `Lastoria` (`--font-lastoria` / `font-lastoria`): Signature wordmark & animated SVG loader.
  - `Holiday` (`--font-holiday` / `font-holiday`): Handwritten signature accent font.
  - `Citadel` (`--font-citadel` / `font-citadel`): Micro-labels, section indices, and editorial metadata.
  - `Roboto` (`--font-roboto` / `font-roboto`): Clean secondary sans-serif for navigation and UI copy.
- Do not invent font files or substitute unrelated random fonts.

---

## 4. Animation & Motion Architecture

- Use **GSAP** (`ScrollTrigger` and `@gsap/react` `useGSAP`) for all timeline and scroll choreography.
- **Three.js** is used exclusively for the procedural 3D Queen (`Queen3DCanvas.tsx` + `queenProfileData.ts`). Keep WebGL usage lean, pause render loops when off-screen/faded out, and dispose geometries, materials, textures, and renderers on unmount.
- Always clean up GSAP contexts (`ctx.revert()` inside `useEffect` / `useGSAP`, never inside event callbacks), `ScrollTrigger` instances, `requestAnimationFrame` loops, observers, timers, and event listeners on unmount.
- Avoid introducing extraneous animation libraries (do not add Lenis unless explicitly planned; `framer-motion` currently remains only in `Signature.tsx` and is a candidate for removal in favor of GSAP).
- Strictly respect `prefers-reduced-motion` and touch-device (`pointer: coarse`) behavior.

---

## 5. Engineering & Verification Guidelines

- **Strictly Client-Side**: No CMS, backend server, database, authentication, or external content management system.
- **Content Integrity**: Never invent fake portfolio projects, testimonials, credentials, or client achievements. Use real or explicitly requested placeholder assets only.
- **Dependency Discipline**: Stick to the React 19 + TypeScript + Vite + Tailwind CSS v4 + GSAP (+ Three.js for the Queen) stack.
- **Phase Discipline & Stability**: Stay within the scope of the active task/phase; do not silently regress Hero or Creative Interlude when building downstream sections.
- **Mandatory Verification**: Before completing any code task, run:
  1. `npx tsc -b` (TypeScript type-check)
  2. `npm run build` (production Vite build)
  3. `trail build` after structural/code changes and `trail check` before committing.

<!-- trail:start -->
## Trail — repo context graph

This repo is indexed in `.trail/cache/`: small linked markdown nodes that explain each
system and carry exact file:line spans, kept in sync with the code through git.

For ANY task here — understanding how something works, finding where code lives,
or scoping a change — get context from the graph before grepping or opening
source files. Re-ask freely (it's cheap) and reuse literal identifiers you
already have (symbol, error string, file name) as the query. New to this repo?
Run `trail map` first — a token-budgeted orientation (dir clusters, hubs,
hotspots), no LLM, no key.

- Run `trail ask "<your question>" --source` → ranked nodes with the relevant
  code spans inlined (each hit's ≤8-line crux by default; `--full` for whole
  definitions when the crux isn't enough). Match the tool to the task shape:
  for understanding or editing, the top node IS the answer — cite its
  `covers:` file:line spans and edit straight from `--source`. For
  exhaustive tasks ("every occurrence / every caller of this pattern"), ranked
  results are top-N, not complete — run `trail grep "<literal>"` instead
  (exhaustive over indexed files, grouped by enclosing symbol), falling back
  to raw `grep -rn` only for unindexed files.
- `trail skeleton <file>` → every definition's signature + span, ~10× cheaper
  than reading the file; use it to skim an API surface.
- `trail callers <symbol>` gives precomputed, exact edges — who calls this.
  Add `--direction out` for what it calls, or `--depth N` to walk
  transitively for the full blast radius. For structural questions, skip
  ranking and use this directly.
- Or browse: `.trail/cache/INDEX.md` lists every node; follow the links.
- Monorepos and folders of multiple repos rank fairly across sub-projects —
  hits carry `[scope/]` labels naming which one they're from. Narrow with
  `trail ask "<task>" --in <scope>/` once you know where you're working.

If a returned span is truncated ("+N more lines"), open the file at that exact
range before finalizing. Only open source files when a node genuinely lacks a
needed detail, and then at the exact file:line the node points to — never
re-read whole files.

After big code changes, refresh the graph with `trail build` (deterministic,
no API key, $0).
<!-- trail:end -->
