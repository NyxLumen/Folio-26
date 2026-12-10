import type { WorkProject } from '../types';

export const rewind: WorkProject = {
  id: 'rewind',
  kind: 'case-study',
  title: 'Rewind',
  thesis: "This product doesn't exist. The film does — Remind yourself, Rewind yourself.",
  discipline: 'Brand Film & Packaging Direction',
  role: 'Creative Direction & AI Film',
  year: '2026',
  summary:
    'A speculative brand film and packaging identity study born from late-night render doodles—built around a single-line mantra ("Remind yourself, Rewind yourself") and an AI-directed commercial cut.',
  challenge:
    'Turning an imaginary product into something that feels physically real on screen—maintaining visual continuity, lighting mood, and pacing across generated shots without losing the editorial restraint of a real brand launch.',
  craft:
    'Directed with Google Flow across ~300 generation credits, ruthlessly cutting shots that looked strong in isolation but broke the rhythm of the edit. Paired the film with bespoke packaging design studies and a kinetic logo reveal.',
  outcome:
    'Completed as an independent product film and packaging direction piece exploring AI-native brand storytelling.',
  stack: ['Google Flow', 'Creative Direction', 'Brand Film', 'Packaging Design'],
  cover: {
    type: 'video',
    src: '/videos/rewind.mp4',
    poster: '/videos/rewind-poster.webp',
    aspectClass: 'aspect-square',
    alt: 'Rewind product brand film',
  },
  accentGradient:
    'linear-gradient(120deg, #090909 0%, #6E081A 52%, #C20E2D 100%)',
  secondaryGradient:
    'linear-gradient(135deg, #222226 0%, #090909 70%, #8A0A20 120%)',
  gallery: [
    {
      media: {
        type: 'image',
        src: '/images/projects/rewind/slide-1.webp',
        alt: 'Rewind packaging design study 01',
      },
      layout: 'third',
      aspectClass: 'aspect-[4/5]',
      caption: 'Packaging study — primary box & wordmark.',
    },
    {
      media: {
        type: 'image',
        src: '/images/projects/rewind/slide-2.webp',
        alt: 'Rewind packaging design study 02',
      },
      layout: 'third',
      aspectClass: 'aspect-[4/5]',
      caption: 'Surface texture & tactile label system.',
    },
    {
      media: {
        type: 'image',
        src: '/images/projects/rewind/slide-3.webp',
        alt: 'Rewind packaging design study 03',
      },
      layout: 'third',
      aspectClass: 'aspect-[4/5]',
      caption: 'Edition typography & back-panel layout.',
    },
  ],
};
