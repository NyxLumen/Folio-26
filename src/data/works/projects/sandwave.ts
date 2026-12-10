import type { WorkProject } from '../types';

export const sandwave: WorkProject = {
  id: 'sandwave',
  kind: 'quick-view',
  title: 'Sandwave Nav',
  thesis: 'An experimental navigation transition—a wave of sand sweeping across the page.',
  discipline: 'WebGL & Motion Engineering',
  role: 'Interaction & Shader Engineering',
  year: '2026',
  summary:
    'Inspired by a concept from Kevin Kopp on X, this study pairs GSAP choreography with custom WebGL shaders and DOM rasterization so opening navigation feels like a tactile wave of sand sweeping across the viewport.',
  stack: ['WebGL', 'GLSL', 'GSAP', 'TypeScript', 'Vite'],
  cover: {
    type: 'video',
    src: '/videos/sandwave.mp4',
    poster: '/videos/sandwave-poster.webp',
    alt: 'Sandwave navigation transition walkthrough',
  },
  accentGradient:
    'linear-gradient(120deg, #090909 0%, #6E081A 55%, #C20E2D 100%)',
  secondaryGradient:
    'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  links: {
    live: 'https://sandwave-nav.vercel.app/',
  },
};
