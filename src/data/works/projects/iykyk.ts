import type { WorkProject } from '../types';

export const iykyk: WorkProject = {
  id: 'iykyk',
  kind: 'case-study',
  title: 'IYKYK',
  thesis: 'An interactive editorial pre-launch experience for a pocket-sized anti-hangover candy brand.',
  discipline: 'Creative Direction & Frontend Engineering',
  role: 'Design & Creative Engineering',
  year: '2026',
  summary:
    'Pre-launch web experience for IYKYK, translating a late-night comic-inspired narrative into a scroll-driven, multi-scene React and GSAP showcase with progressive asset loading and mobile-first adaptation.',
  challenge:
    'Pre-launch consumer brands need instant personality without sacrificing load speed on mobile networks. The experience had to orchestrate a full multi-scene visual story—from the invite and night-out buildup to the morning-after reveal—while staying responsive across desktop and touch devices.',
  craft:
    'Built with React 18, TypeScript, Vite, GSAP, and Lenis smooth scrolling, backed by a custom progressive asset loader and dedicated desktop/mobile scene routing. Each narrative beat is modularized into self-contained scene components with editorial collage typography and responsive framing.',
  outcome:
    'Shipped as a fast, interactive pre-launch storefront and waitlist experience for IYKYK.',
  stack: ['React 18', 'TypeScript', 'GSAP', 'Lenis', 'Vite'],
  cover: {
    type: 'video',
    src: '/videos/iykyk.mp4',
    poster: '/videos/iykyk-poster.webp',
    aspectClass: 'aspect-[16/9]',
    alt: 'IYKYK pre-launch website walkthrough',
  },
  accentGradient:
    'linear-gradient(135deg, #161619 0%, #090909 55%, #C20E2D 135%)',
  secondaryGradient:
    'radial-gradient(circle at 60% 40%, #C20E2D 0%, #1F1F24 55%, #090909 100%)',
  links: {
    live: 'https://iykyk-pi.vercel.app/',
  },
};
