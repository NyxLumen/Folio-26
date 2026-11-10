# FOLIO 26 — Agent Operating Instructions

This repository contains the source code for **FOLIO 26**, a bespoke multidisciplinary designer and creative developer portfolio.

All agents and contributors working on this project must strictly adhere to the following principles and constraints:

## 1. Visual Identity & Brand System
- **Core Palette**:
  - Background: `#090909` (predominant deep black)
  - Primary text: `#FFFFFF` (crisp white)
  - Accent: `#F00038` (distinctive red accent)
  - Secondary text / Muted: `#8E8E93` (muted neutral grey)
  - Borders: `#1F1F1F` (subtle dark grey)
- **Typography Tokens**:
  - `Holiday`: Handwritten signature accent (`--font-holiday` / `font-holiday`)
  - `Moara`: Primary editorial display and body typography (`--font-moara` / `font-moara`)
  - `Citadel`: Experimental alternate display typography (`--font-citadel` / `font-citadel`)
- Do not invent font files or substitute unrelated random fonts.

## 2. Animation & Motion Architecture
- Use **GSAP** (with `ScrollTrigger` and `@gsap/react` `useGSAP`) for intentional, cinematic animation sequences.
- Always clean up GSAP contexts, observers, and event listeners on unmount.
- Strictly respect accessibility and `prefers-reduced-motion` settings.
- Avoid extraneous animation libraries (e.g. no premature Lenis or complex three.js dependencies unless specifically requested in the phase).

## 3. Engineering & Architecture Guidelines
- **Strictly Client-Side**: No CMS, backend server, database, authentication, or external content management system.
- **Content Integrity**: Never invent fake portfolio projects, testimonials, credentials, or client achievements. Use real or explicitly requested placeholder assets only.
- **Dependency Discipline**: Avoid unnecessary dependencies. Use the existing React + TypeScript + Vite + Tailwind CSS v4 + GSAP stack.
- **Phase Discipline**: Stay strictly within the scope of the current phase. Do not jump ahead into subsequent phases.
- **Stability**: Avoid modifying unrelated working features or breaking existing layouts.
- **Verification**: Always verify changes by running TypeScript type-checking (`tsc -b`) and a production build (`npm run build`) before completing any task.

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
