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

**FOLIO 26** is a strictly client-side, single-page continuous portfolio (`src/App.tsx`, no router) wrapped in `SharedQueenProvider`:

- **Opening Sequence**: `CircleReveal` + `SignatureLoader` (`src/components/loader/CircleReveal.tsx`, `SignatureLoader.tsx`, and `src/components/ui/signature.tsx` using `opentype.js` + `Lastoria`), bypassable via `?skipLoader`.
- **Fixed Navigation & Chrome**: `Navigation.tsx` (`z-40`, dynamically adapts light/dark contrast via the `nav-light-bg` custom event) and `MinimalScrollbar.tsx` (custom auto-hiding scroll pill; native scrollbars are hidden in `globals.css`).
- **Unified Pinned Showcase** (`<main id="main-content">` → `src/sections/HeroShowcaseTransition.tsx`): A single pinned `ScrollTrigger` timeline (`end: '+=2050%'`, `scrub: 0.65`) orchestrating all stages sequentially:
  1. **Hero & Card Stage** (`#hero`, `src/sections/Hero.tsx` + `KineticHeadline.tsx` + `Queen3DCanvas.tsx`) — Kinetic condensed/serif typography masked over a procedural 3D faceted Queen, shrinking into a floating card on scroll.
  2. **Crimson Backdrop, Dual Marquee & Manifesto** (`TopographicShaderBackground` `variant="crimson"`) — Velocity-boosted quote tracks and obsidian wipe-revealed manifesto lines.
  3. **Side-Scrolling About Track** (`#about`) — 7-beat horizontal track with ghost parallax, velocity skew, and a scrubbed `Lastoria` SVG signature.
  4. **Selected Work** (`#work`) — Crimson-to-white topography morph (`topo-white-morph`), centered morphing heading, 6 floating interactive cards (`FloatingWorkCard.tsx`), and FLIP-expanded modal (`WorkDetailModal.tsx`).
  5. **Other Works** (`#other-works`) — 3 counter-scrolling velocity filmstrips with shader dark-band hover reveals (`topo-dark-bands`).
  6. **Contact** (`#contact`, `src/sections/ContactSection.tsx`) — Obsidian-dissolve topography shader (`topo-obsidian-eat`, `variant="obsidian-dissolve"`) revealing the final CTA and footer.

> **Note on unused/legacy files**: `CreativeInterlude.tsx`, `SelectedWorkSection.tsx`, `FlowingFluidCanvas.tsx`, and `*Placeholder.tsx` are not mounted in `src/App.tsx`. Check `src/App.tsx` and `HeroShowcaseTransition.tsx` before editing any section.

---

## 3. Visual Identity & Brand System

- **Core Palette** (`src/styles/globals.css`):
  - Background: `#090909` (`--color-background` / `bg-background`)
  - Surface / Elevated: `#121212` (`--color-surface`) / `#1A1A1A` (`--color-surface-elevated`)
  - Primary Text: `#FFFFFF` (`--color-foreground` / `text-foreground`)
  - Muted / Secondary: `#8E8E93` (`--color-muted`) and `#636366` (`--color-muted-dark`)
  - Borders / Separators: `#1F1F1F` (`--color-border`) and `#171717` (`--color-border-subtle`)
  - Crimson Accent: `#C20E2D` (`--color-accent` / `--accent` in `globals.css`); `#F00038` and `#E40804` also appear in a few accent/selection spots (`index.html`, filmstrip hover). Prefer `--color-accent` (`#C20E2D`) for consistency.
- **Typography Tokens** (`src/styles/fonts.css` & `src/styles/globals.css`):
  - `Lastoria` (`--font-lastoria` / `font-lastoria`): Signature script font (`SignatureLoader` & wordmark).
  - `Humane` (`--font-humane` / `font-humane`): Ultra-condensed grotesque display.
  - `Harmond` (`--font-harmond` / `font-harmond`): High-contrast condensed serif for section headings.
  - `Moniqa` (`--font-moniqa` / `font-moniqa`): Tall condensed editorial serif for Hero interruption.
  - `Nohemi` (`--font-nohemi` / `--font-sans`): Contemporary geometric sans-serif for body & statements.
  - `Geist` (`--font-geist`) & `Geist Mono` (`--font-geist-mono` / `--font-mono`): Clean UI sans & technical monospace.
- Do not invent font files or substitute unrelated random fonts.

---

## 4. Animation & Motion Architecture

- Use **GSAP** (`ScrollTrigger` and `@gsap/react` `useGSAP`) for all timeline and scroll choreography.
- **Three.js** is used for the procedural 3D Queen (`Queen3DCanvas.tsx` + `queenProfileData.ts`) and custom GLSL topography backdrops (`TopographicShaderBackground.tsx`). Keep WebGL usage lean, pause render loops when off-screen/faded out, and dispose geometries, materials, textures, and renderers on unmount.
- Always clean up GSAP contexts (`ctx.revert()` inside `useEffect` / `useGSAP`, never inside event callbacks), `ScrollTrigger` instances, `requestAnimationFrame` loops, observers, timers, and event listeners on unmount.
- Avoid introducing extraneous animation libraries (do not add Lenis unless explicitly planned; `framer-motion` currently remains only in `src/components/ui/signature.tsx` and is a candidate for removal in favor of GSAP).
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
