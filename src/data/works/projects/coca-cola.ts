import type { WorkProject } from '../types';

export const cocaCola: WorkProject = {
  id: 'coca-cola',
  kind: 'case-study',
  title: 'Coca-Cola Experience',
  thesis: 'A commercial you can touch—Classic melts into Diet, Diet melts into Zero.',
  discipline: '3D Web & Interactive Brand',
  role: 'Design & Creative Engineering',
  year: '2026',
  summary:
    'An unofficial interactive brand concept for Coca-Cola built to replace static product brochures with a tactile, real-time 3D experience where moving across the screen shifts flavors, lighting, and the entire page atmosphere.',
  challenge:
    'Most beverage and consumer brand sites feel like static digital catalogs—flat photography, a flavor dropdown, and little reason to linger. The goal was to make visitors pause and explore by turning flavor switching into a continuous physical gesture.',
  craft:
    'Engineered with React 19, TypeScript, Three.js, and custom fluid/viewer modules on Vite. Moving across the canvas pulls the next flavor straight into view—transitioning seamlessly between Coca-Cola Classic, Diet, and Zero while the surrounding typography and backdrop react in sync.',
  outcome:
    'Built as a desktop-first interactive brand study (unofficial concept, not affiliated with Coca-Cola).',
  stack: ['React 19', 'Three.js', 'TypeScript', 'Vite'],
  cover: {
    type: 'video',
    src: '/videos/coca-cola.mp4',
    poster: '/videos/coca-cola-poster.webp',
    aspectClass: 'aspect-[16/9]',
    alt: 'Coca-Cola Experience interactive 3D flavor transition walkthrough',
  },
  accentGradient:
    'radial-gradient(circle at 30% 40%, #C20E2D 0%, #4A0714 48%, #090909 100%)',
  secondaryGradient:
    'linear-gradient(145deg, #161619 0%, #090909 65%, #C20E2D 145%)',
  links: {
    repo: 'https://github.com/NyxLumen/Coca-Cola-Experience',
  },
};
