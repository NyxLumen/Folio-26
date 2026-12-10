import type React from 'react';
import type { WorkCardItem } from '@/components/ui/WorkDetailModal';

export const SPACE_GROTESK_STYLE: React.CSSProperties = {
  fontFamily: "'Nohemi', sans-serif",
  fontWeight: 400,
  fontStyle: 'normal',
  letterSpacing: '-0.035em',
};

export const INSTRUMENT_BOLD_STYLE: React.CSSProperties = {
  fontFamily: "'Harmond', Georgia, serif",
  fontStyle: 'normal',
  fontWeight: 600,
  letterSpacing: '0.01em',
};

export const MANIFESTO_LINES = [
  {
    parts: [
      { text: 'REDEFINING', serif: true },
      { text: ' CRAFT,', serif: false },
    ],
  },
  {
    parts: [
      { text: 'OBSESSED WITH ', serif: false },
      { text: 'DETAIL', serif: true },
      { text: ',', serif: false },
    ],
  },
  {
    parts: [
      { text: 'BUILDING ', serif: false },
      { text: 'DIGITAL', serif: true },
      { text: ' WORLDS', serif: false },
    ],
  },
  {
    parts: [
      { text: 'THAT MOVE ', serif: false },
      { text: 'PEOPLE', serif: true },
      { text: '.', serif: false },
    ],
  },
  {
    parts: [
      { text: 'DESIGN & ', serif: false },
      { text: 'ENGINEERING', serif: true },
    ],
  },
  {
    parts: [
      { text: 'IN PURE ', serif: false },
      { text: 'HARMONY.', serif: false },
    ],
  },
];

export const QUOTE_LINE_1 = 'WE CRAFT IN MOTION\u00A0\u00A0\u00A0DESIGNED WITH OBSESSION\u00A0\u00A0\u00A0';
export const QUOTE_LINE_2 = 'EVERY PIXEL INTENTIONAL\u00A0\u00A0\u00A0BEYOND THE ORDINARY\u00A0\u00A0\u00A0';

// Structural placeholders — 6 pure media cards (image/video) with varied horizontal ratios
// Cards 1–4 open full scrollable Case Study specimens; Cards 5–6 open compact Quick-View cards
export const SELECTED_WORK_CARDS: WorkCardItem[] = [
  {
    id: 'work-01',
    kind: 'case-study',
    title: 'Editorial Commerce Flagship',
    thesis: 'Turning high-fashion lookbooks into a tactile, zero-latency storefront.',
    discipline: 'Art Direction & Frontend',
    role: 'Design & Creative Engineering',
    year: '2026',
    summary:
      'Placeholder case study for a flagship brand storefront combining crisp editorial typography with fluid browser transitions.',
    challenge:
      'Placeholder challenge narrative: outline the tension between heavy editorial photography, strict performance budgets, and keeping scroll choreography effortless across desktop and touch devices.',
    craft:
      'Placeholder craft narrative: detail the typographic scale, custom WebGL transitions, layout grid decisions, and modular component architecture ready for your real case study copy.',
    outcome: 'Placeholder outcome: ready for live metrics, client notes, and deployment link.',
    stack: ['React 19', 'TypeScript', 'GSAP', 'Design System'],
    depth: 1.15,
    entryFrom: { x: '-55vw', y: '-15vh' },
    positionClass: 'top-[10vh] sm:top-[11vh] left-[3vw] sm:left-[4vw] w-[46vw] sm:w-[30vw] max-w-[430px]',
    previewAspectClass: 'aspect-[16/9]',
    accentGradient:
      'radial-gradient(circle at 28% 35%, #C20E2D 0%, #4A0714 48%, #090909 100%)',
    secondaryGradient:
      'linear-gradient(145deg, #161619 0%, #090909 65%, #C20E2D 145%)',
  },
  {
    id: 'work-02',
    kind: 'case-study',
    title: 'Real-Time Shader Canvas',
    thesis: 'Procedural GPU surfaces responding smoothly to every cursor movement.',
    discipline: 'WebGL & GLSL',
    role: 'Shader Authoring & Interaction',
    year: '2026',
    summary:
      'Placeholder case study for an interactive 3D and custom fragment-shader experience built to run smoothly across devices.',
    challenge:
      'Placeholder challenge narrative: describe balancing high-DPI screen-space contour anti-aliasing, frame pacing, and clean fallback behavior on constrained hardware.',
    craft:
      'Placeholder craft narrative: break down the 3D simplex noise field, fwidth derivative extraction, off-screen IntersectionObserver pausing, and pointer damping.',
    outcome: 'Placeholder outcome: ready for live demo URL and repository link.',
    stack: ['Three.js', 'GLSL', 'TypeScript', 'Vite'],
    depth: 1.4,
    entryFrom: { x: '5vw', y: '-45vh' },
    positionClass: 'top-[19vh] left-[40vw] sm:top-[11vh] sm:left-[42vw] w-[42vw] sm:w-[24vw] max-w-[350px]',
    previewAspectClass: 'aspect-[5/3]',
    accentGradient:
      'linear-gradient(135deg, #2D2D36 0%, #0D0D10 55%, #C20E2D 135%)',
    secondaryGradient:
      'radial-gradient(circle at 60% 40%, #C20E2D 0%, #1F1F24 55%, #090909 100%)',
  },
  {
    id: 'work-03',
    kind: 'case-study',
    title: 'Interactive Product System',
    thesis: 'A modular UI foundation built for dense workflows without visual fatigue.',
    discipline: 'Product Design & Engineering',
    role: 'Product Design & Frontend Lead',
    year: '2025',
    summary:
      'Placeholder case study for a modular component system and interactive web application designed from first typographic sketches to production.',
    challenge:
      'Placeholder challenge narrative: explain how the interface simplified complex user flows while maintaining strict keyboard accessibility and visual calm.',
    craft:
      'Placeholder craft narrative: highlight token architecture, state choreography, and design-to-code parity across every screen.',
    outcome: 'Placeholder outcome: ready for real product screenshots and case results.',
    stack: ['Design Systems', 'React', 'Tailwind CSS', 'Figma'],
    depth: 1.25,
    entryFrom: { x: '55vw', y: '-10vh' },
    positionClass: 'top-[10vh] right-[2vw] sm:top-[13vh] sm:right-[3vw] w-[44vw] sm:w-[25vw] max-w-[360px]',
    previewAspectClass: 'aspect-[16/10]',
    accentGradient:
      'linear-gradient(120deg, #090909 0%, #6E081A 52%, #C20E2D 100%)',
    secondaryGradient:
      'linear-gradient(135deg, #222226 0%, #090909 70%, #8A0A20 120%)',
  },
  {
    id: 'work-04',
    kind: 'case-study',
    title: 'Spatial Brand Architecture',
    thesis: 'Translating physical gallery identity into kinetic web layouts.',
    discipline: 'Brand & Interactive Direction',
    role: 'Creative Direction & Dev',
    year: '2025',
    summary:
      'Placeholder case study for an identity-driven web launch featuring custom motion systems and bespoke typography.',
    challenge:
      'Placeholder challenge narrative: outline how to bridge print-grade editorial restraint with responsive interactive storytelling.',
    craft:
      'Placeholder craft narrative: detail the grid ratios, optical spacing, and scroll-triggered transitions.',
    outcome: 'Placeholder outcome: ready for real visuals and project link.',
    stack: ['React', 'GSAP', 'Typography', 'Figma'],
    depth: 1.1,
    entryFrom: { x: '-55vw', y: '12vh' },
    positionClass: 'bottom-[21vh] left-[2vw] sm:bottom-[23vh] sm:left-[3vw] w-[48vw] sm:w-[30vw] max-w-[430px]',
    previewAspectClass: 'aspect-[21/9]',
    accentGradient:
      'radial-gradient(circle at 20% 60%, #8E0B22 0%, #141418 58%, #090909 100%)',
    secondaryGradient:
      'linear-gradient(135deg, #090909 0%, #2B2B32 55%, #C20E2D 130%)',
  },
  {
    id: 'work-05',
    kind: 'quick-view',
    title: 'Motion & Typography Lab',
    thesis: 'Small kinetic experiments exploring SVG strokes and scroll momentum.',
    discipline: 'Experimental Frontends',
    role: 'Creative Coding Experiment',
    year: '2025',
    summary:
      'Placeholder quick-view slot for smaller interactive experiments, kinetic typography studies, and micro-interactions.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['GSAP', 'OpenType.js', 'Canvas 2D'],
    depth: 1.35,
    entryFrom: { x: '-5vw', y: '45vh' },
    positionClass: 'bottom-[6vh] left-[26vw] sm:bottom-[5vh] sm:left-[33vw] w-[44vw] sm:w-[25vw] max-w-[370px]',
    previewAspectClass: 'aspect-[16/9]',
    accentGradient:
      'radial-gradient(circle at 75% 30%, #C20E2D 0%, #1C1C20 65%, #090909 100%)',
    secondaryGradient:
      'radial-gradient(circle at 30% 60%, #2A2A30 0%, #090909 80%)',
  },
  {
    id: 'work-06',
    kind: 'quick-view',
    title: 'Procedural 3D Study',
    thesis: 'Lighting and PBR material studies running directly in Three.js.',
    discipline: '3D & Interaction',
    role: 'WebGL Exploration',
    year: '2026',
    summary:
      'Placeholder quick-view slot for standalone 3D studies, custom studio lighting rigs, and real-time material morphs.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['Three.js', 'TypeScript', 'GLSL'],
    depth: 0.95,
    entryFrom: { x: '55vw', y: '20vh' },
    positionClass: 'bottom-[8vh] right-[2vw] sm:bottom-[10vh] sm:right-[5vw] w-[46vw] sm:w-[28vw] max-w-[410px]',
    previewAspectClass: 'aspect-[16/8]',
    accentGradient:
      'linear-gradient(155deg, #1E1E24 0%, #090909 50%, #A80C27 125%)',
    secondaryGradient:
      'linear-gradient(135deg, #2A2A30 0%, #090909 80%)',
  },
];

export const CARD_FLY_OUT_TARGETS = [
  { x: '-62vw', y: '-54vh', scale: 2.35, rot: -6 },
  { x: '4vw', y: '-65vh', scale: 2.55, rot: 3 },
  { x: '62vw', y: '-44vh', scale: 2.35, rot: 7 },
  { x: '-62vw', y: '44vh', scale: 2.3, rot: -5 },
  { x: '-6vw', y: '64vh', scale: 2.5, rot: 4 },
  { x: '62vw', y: '54vh', scale: 2.25, rot: -6 },
] as const;

export interface FilmstripItem extends WorkCardItem {
  row: 0 | 1 | 2;
}

export const OTHER_WORKS_FILMSTRIP: FilmstripItem[] = [
  {
    id: 'film-01',
    row: 0,
    kind: 'quick-view',
    title: 'Kinetic Glyph Study',
    thesis: 'Procedural vector stroke experiments.',
    discipline: 'Typography & SVG',
    role: 'Experimental Build',
    year: '2026',
    summary:
      'Placeholder quick-view slot for kinetic typography and vector stroke experiments. Replace with real visuals and live URL.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['OpenType.js', 'GSAP', 'SVG'],
    depth: 1,
    entryFrom: { x: '0', y: '0' },
    positionClass: '',
    previewAspectClass: '',
    accentGradient: 'radial-gradient(circle at 30% 40%, #C20E2D 0%, #3A050F 55%, #090909 100%)',
    secondaryGradient: 'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  },
  {
    id: 'film-02',
    row: 0,
    kind: 'quick-view',
    title: 'Simplex Contour Toy',
    thesis: 'Real-time 3D noise elevation lines.',
    discipline: 'GLSL Shaders',
    role: 'Shader Study',
    year: '2026',
    summary:
      'Placeholder quick-view slot for a lightweight WebGL contour shader playground.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['Three.js', 'GLSL', 'TypeScript'],
    depth: 1,
    entryFrom: { x: '0', y: '0' },
    positionClass: '',
    previewAspectClass: '',
    accentGradient: 'linear-gradient(135deg, #24242B 0%, #090909 65%, #C20E2D 135%)',
    secondaryGradient: 'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  },
  {
    id: 'film-03',
    row: 1,
    kind: 'quick-view',
    title: 'Scroll Momentum Grid',
    thesis: 'Velocity-driven layout distortion.',
    discipline: 'Motion Engineering',
    role: 'UI Prototype',
    year: '2025',
    summary:
      'Placeholder quick-view slot for velocity-coupled scroll choreography and spring physics tests.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['GSAP', 'ScrollTrigger', 'React 19'],
    depth: 1,
    entryFrom: { x: '0', y: '0' },
    positionClass: '',
    previewAspectClass: '',
    accentGradient: 'linear-gradient(120deg, #090909 0%, #6E081A 55%, #C20E2D 100%)',
    secondaryGradient: 'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  },
  {
    id: 'film-04',
    row: 1,
    kind: 'quick-view',
    title: 'Faceted PBR Rig',
    thesis: 'Studio softbox reflections in Three.js.',
    discipline: '3D & Lighting',
    role: 'WebGL Study',
    year: '2026',
    summary:
      'Placeholder quick-view slot for procedural Three.js geometry and real-time equirectangular studio lighting.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['Three.js', 'PBR', 'TypeScript'],
    depth: 1,
    entryFrom: { x: '0', y: '0' },
    positionClass: '',
    previewAspectClass: '',
    accentGradient: 'radial-gradient(circle at 70% 35%, #C20E2D 0%, #1C1C20 65%, #090909 100%)',
    secondaryGradient: 'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  },
  {
    id: 'film-05',
    row: 2,
    kind: 'quick-view',
    title: 'Brutalist Index System',
    thesis: 'Minimalist archival navigation.',
    discipline: 'Product UI',
    role: 'Design Experiment',
    year: '2025',
    summary:
      'Placeholder quick-view slot for an editorial index and keyboard-first navigation study.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['React', 'Tailwind CSS', 'Figma'],
    depth: 1,
    entryFrom: { x: '0', y: '0' },
    positionClass: '',
    previewAspectClass: '',
    accentGradient: 'linear-gradient(155deg, #1E1E24 0%, #090909 50%, #A80C27 125%)',
    secondaryGradient: 'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  },
  {
    id: 'film-06',
    row: 2,
    kind: 'quick-view',
    title: 'Acrylic Glass Surface',
    thesis: 'Refractive card casing and specular glare.',
    discipline: 'Visual Craft',
    role: 'CSS & Motion',
    year: '2026',
    summary:
      'Placeholder quick-view slot for translucent depth layering and pointer-reactive specular glare.',
    challenge: '',
    craft: '',
    outcome: '',
    stack: ['CSS 3D', 'Pointer Events', 'React'],
    depth: 1,
    entryFrom: { x: '0', y: '0' },
    positionClass: '',
    previewAspectClass: '',
    accentGradient: 'radial-gradient(circle at 25% 65%, #8E0B22 0%, #141418 58%, #090909 100%)',
    secondaryGradient: 'linear-gradient(135deg, #16161A 0%, #090909 100%)',
  },
];

export const FILMSTRIP_ROWS: { items: FilmstripItem[]; direction: 1 | -1; speed: number }[] = [
  { items: OTHER_WORKS_FILMSTRIP.filter((i) => i.row === 0), direction: 1, speed: 0.022 },
  { items: OTHER_WORKS_FILMSTRIP.filter((i) => i.row === 1), direction: -1, speed: 0.028 },
  { items: OTHER_WORKS_FILMSTRIP.filter((i) => i.row === 2), direction: 1, speed: 0.024 },
];
