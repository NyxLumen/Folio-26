import type { WorkProject } from '../types';

export const misty: WorkProject = {
  id: 'misty',
  kind: 'quick-view',
  title: 'Misty',
  thesis: 'A calm, animated weather interface that reacts to real-time sky conditions.',
  discipline: 'UI Craft & Weather Interface',
  role: 'Design & Frontend Engineering',
  year: '2026',
  summary:
    'Built during The Odin Project, Misty turns weather lookups into an atmospheric experience—pairing live Visual Crossing API data with liquid-glass HUD styling and smooth dual-video sky crossfades.',
  stack: ['Vanilla JS', 'HTML', 'CSS', 'Vite', 'Visual Crossing API'],
  cover: {
    type: 'video',
    src: '/videos/misty.mp4',
    poster: '/videos/misty-poster.webp',
    alt: 'Misty animated weather interface walkthrough',
  },
  accentGradient:
    'radial-gradient(circle at 70% 35%, #C20E2D 0%, #1C1C20 65%, #090909 100%)',
  secondaryGradient:
    'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  links: {
    live: 'https://nyxmisty.vercel.app/',
    repo: 'https://github.com/NyxLumen/Misty',
  },
};
