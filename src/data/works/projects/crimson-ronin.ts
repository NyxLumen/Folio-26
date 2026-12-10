import type { WorkProject } from '../types';

export const crimsonRonin: WorkProject = {
  id: 'crimson-ronin',
  kind: 'quick-view',
  title: 'Crimson Ronin Hero',
  thesis: 'Cinematic AI-directed video hero capturing Japanese landscapes and wandering ronin.',
  discipline: 'Motion Hero & AI Video',
  role: 'Concept, Video Direction & Frontend',
  year: '2026',
  summary:
    'An atmospheric hero section study built around Veo-generated motion clips edited in CapCut and choreographed with GSAP and React 19—turning static visual inspiration into a quiet, cinematic web opening.',
  stack: ['React 19', 'GSAP', 'TypeScript', 'Veo', 'Vite'],
  cover: {
    type: 'video',
    src: '/videos/crimson-ronin.mp4',
    poster: '/videos/crimson-ronin-poster.webp',
    alt: 'Crimson Ronin Hero cinematic motion walkthrough',
  },
  accentGradient:
    'radial-gradient(circle at 30% 40%, #C20E2D 0%, #3A050F 55%, #090909 100%)',
  secondaryGradient:
    'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  links: {
    repo: 'https://github.com/NyxLumen/Crimson-Ronin-Hero',
  },
};
