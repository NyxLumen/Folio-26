import type { WorkProject } from '../types';

export const superbloom: WorkProject = {
  id: 'superbloom',
  kind: 'case-study',
  title: "SUPER BLOOM '26",
  thesis: 'Sweet. Sound. Chaos. — a cyber-industrial festival landing page for Mumbai.',
  discipline: 'Creative Direction & Motion Frontend',
  role: 'Design & Frontend Engineering',
  year: '2026',
  summary:
    'A high-contrast, motion-heavy landing page for a fictional 2026 Mumbai music festival—combining real-time font-cycling typography, a 3D-skewed countdown, video headliners, and a terminal-style waitlist.',
  challenge:
    'Balancing an aggressive cyber-industrial aesthetic—skewed grids, multi-font decryption titles, and video headliner cards—without breaking mobile viewports or choking initial page load.',
  craft:
    'Built with semantic HTML5, CSS Grid, Vanilla JS, and GSAP ScrollTrigger on Vite. Features a 7-typeface "Loki" hero decryption effect, lazy-loaded MP4 headliner loops, an infinite GSAP marquee, and a command-line pre-sale waitlist.',
  outcome:
    'Deployed live on Vercel as a responsive, zero-framework motion showcase.',
  stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Vite'],
  cover: {
    type: 'video',
    src: '/videos/superbloom.mp4',
    poster: '/videos/superbloom-poster.webp',
    aspectClass: 'aspect-[16/9]',
    alt: "SUPER BLOOM '26 cyber-industrial festival landing page",
  },
  accentGradient:
    'radial-gradient(circle at 75% 30%, #C20E2D 0%, #1C1C20 65%, #090909 100%)',
  secondaryGradient:
    'radial-gradient(circle at 30% 60%, #2A2A30 0%, #090909 80%)',
  links: {
    live: 'https://superbloom.vercel.app/',
    repo: 'https://github.com/NyxLumen/Super-Bloom',
  },
};
