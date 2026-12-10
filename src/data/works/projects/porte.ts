import type { WorkProject } from '../types';

export const porte: WorkProject = {
  id: 'porte',
  kind: 'case-study',
  title: 'PORTÉ',
  thesis: 'Moving fashion tech from model-centric to me-centric with tactile, jitter-free parallax.',
  discipline: 'Hackathon Build & Motion Frontend',
  role: 'Design & Frontend Engineering',
  year: '2026',
  summary:
    'Built in ~2 hours during a hackathon for PORTÉ—a fashion-tech platform concept that generates a 3D digital avatar from a single photo for AI-powered virtual outfit try-ons.',
  challenge:
    'Static fashion landing pages fail to convey the personal, tactile feel of a virtual fitting room. Within a 2-hour sprint, the hero needed to feel alive and responsive without introducing scroll jitter.',
  craft:
    'Used v0 to scaffold the initial layout structure fast, then spent the sprint dialing in parallax depth, easing, and micro-motion details until the entire landing experience felt smooth and cohesive.',
  outcome:
    'Delivered as a rapid hackathon hero showcase for the PORTÉ virtual try-on concept.',
  stack: ['React', 'Parallax Motion', 'Tailwind CSS', 'v0'],
  cover: {
    type: 'video',
    src: '/videos/porte.mp4',
    poster: '/videos/porte-poster.webp',
    aspectClass: 'aspect-[4/3]',
    alt: 'PORTÉ hackathon hero section walkthrough',
  },
  accentGradient:
    'linear-gradient(155deg, #1E1E24 0%, #090909 50%, #A80C27 125%)',
  secondaryGradient:
    'linear-gradient(135deg, #2A2A30 0%, #090909 80%)',
  links: {
    repo: 'https://github.com/NyxLumen/PORTE',
  },
};
