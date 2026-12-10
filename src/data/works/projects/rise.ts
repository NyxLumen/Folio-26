import type { WorkProject } from '../types';

export const rise: WorkProject = {
  id: 'rise',
  kind: 'quick-view',
  title: 'RISE',
  thesis: "The fall is inevitable. What happens after it isn't.",
  discipline: 'Hero Concept & Creative Direction',
  role: 'Concept, Visual Direction & Frontend',
  year: '2026',
  summary:
    'A hero concept built around the quiet moment after a fall—pairing Gemini Omni visuals of a knight at sunrise with a seamless dual-video crossfade loop and editorial grotesk typography in pure HTML, CSS, and JavaScript.',
  stack: ['HTML', 'CSS', 'Vanilla JS', 'Gemini Omni'],
  cover: {
    type: 'video',
    src: '/videos/rise.mp4',
    poster: '/videos/rise-poster.webp',
    alt: 'RISE hero concept walkthrough',
  },
  accentGradient:
    'linear-gradient(135deg, #24242B 0%, #090909 65%, #C20E2D 135%)',
  secondaryGradient:
    'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  links: {
    live: 'https://nyxlumen.github.io/RISE/',
  },
};
