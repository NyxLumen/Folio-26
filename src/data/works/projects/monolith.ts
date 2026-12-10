import type { WorkProject } from '../types';

export const monolith: WorkProject = {
  id: 'monolith',
  kind: 'quick-view',
  title: 'Monolith',
  thesis: 'Timeless Essentials. Elevated — a tactile, monochromatic take on Neumorphic eCommerce.',
  discipline: 'Design System & eCommerce UI',
  role: 'Design & Frontend Engineering',
  year: '2026',
  summary:
    'A conceptual eCommerce storefront reimagining Neumorphism (Soft UI) into something grounded, usable, and tactile—built with React 19, TypeScript, Motion, and Tailwind CSS on Vite.',
  stack: ['React 19', 'TypeScript', 'Motion', 'Tailwind CSS', 'Vite'],
  cover: {
    type: 'image',
    src: '/images/projects/monolith/hero.webp',
    alt: 'Monolith Neumorphic eCommerce storefront hero',
  },
  accentGradient:
    'linear-gradient(155deg, #1E1E24 0%, #090909 50%, #A80C27 125%)',
  secondaryGradient:
    'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  links: {
    live: 'https://mnlth.vercel.app/',
    repo: 'https://github.com/NyxLumen/Monolith',
  },
};
