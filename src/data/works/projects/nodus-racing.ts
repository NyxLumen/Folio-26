import type { WorkProject } from '../types';

export const nodusRacing: WorkProject = {
  id: 'nodus-racing',
  kind: 'case-study',
  title: 'Nodus Racing',
  thesis: 'Official website for our college racing team—choosing clean, fast minimalism over bloat.',
  discipline: 'Web Design & 3D Frontend',
  role: 'Design & Creative Engineering',
  year: '2026',
  summary:
    'Built for the college racing team as a real-world freelance build—combining React, GSAP motion choreography, and React Three Fiber 3D elements into a fast, usable team site.',
  challenge:
    'After planning two full design concepts across 17 slides, the layout felt unnatural once it hit the browser. The hardest call was deciding when to stop adding animations and keep the experience lightweight, responsive, and effortless to navigate.',
  craft:
    'Engineered with React, GSAP, and React Three Fiber, iterating directly in code—restructuring sections and rethinking flow on the fly until the pacing felt natural while keeping the interface lean and minimal.',
  outcome:
    'Shipped as the official Nodus Racing team website, balancing 3D visual presence with fast everyday usability.',
  stack: ['React', 'GSAP', 'React Three Fiber', '3D Web'],
  cover: {
    type: 'video',
    src: '/videos/nodus-racing.mp4',
    poster: '/videos/nodus-racing-poster.webp',
    aspectClass: 'aspect-[888/640]',
    alt: 'Nodus Racing official website walkthrough',
  },
  accentGradient:
    'radial-gradient(circle at 20% 60%, #8E0B22 0%, #141418 58%, #090909 100%)',
  secondaryGradient:
    'linear-gradient(135deg, #090909 0%, #2B2B32 55%, #C20E2D 130%)',
  links: {
    live: 'https://nodus-racing.vercel.app/',
  },
};
