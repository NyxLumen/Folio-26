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
