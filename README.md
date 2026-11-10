# FOLIO 26

Multidisciplinary designer & creative developer portfolio.

## Stack

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS v4
- **Animation**: GSAP + ScrollTrigger + @gsap/react
- **Icons**: Lucide React

## Setup & Development

### Prerequisites

- Node.js >= 18 (recommended: Node 20+)
- npm >= 9

### Installation

```bash
npm install
```

### Development Server

Start the local development server at `http://localhost:3000`:

```bash
npm run dev
```

### Production Build

Typecheck and bundle for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Visual Identity Tokens

- **Background**: `#090909`
- **Primary Text**: `#FFFFFF`
- **Accent**: `#F00038`
- **Secondary / Muted Text**: `#8E8E93`
- **Subtle Borders**: `#1F1F1F`

### Typography

Custom fonts will be provided in `public/fonts/`:
- `Holiday`: Handwritten signature (`--font-holiday` / `font-holiday`)
- `Moara`: Primary display typography (`--font-moara` / `font-moara`)
- `Citadel`: Experimental alternate typography (`--font-citadel` / `font-citadel`)

## Project Structure

```
src/
  animations/     # GSAP timeline choreographies & hooks
  components/     # Layout, navigation, loader, and UI components
    layout/
    navigation/
    loader/
    ui/
  data/           # Static portfolio data & project definitions
  hooks/          # Custom React hooks
  lib/            # GSAP configuration and utilities
  sections/       # Portfolio page sections
  styles/         # Global styles, Tailwind v4 tokens & font-face declarations
  types/          # TypeScript domain and schema types
  App.tsx         # Root application shell
  main.tsx        # Application mount entrypoint
public/
  fonts/          # Holiday, Moara, and Citadel fonts
  images/         # Project screenshots, textures, and assets
  videos/         # Motion clips and showreels
```
