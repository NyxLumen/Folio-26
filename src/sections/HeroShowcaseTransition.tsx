import { useEffect, useRef, useState } from 'react';
import * as opentype from 'opentype.js';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import Hero from '@/sections/Hero';
import { useSharedQueen } from '@/context/SharedQueenContext';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';
import WorkDetailModal, { type WorkCardItem } from '@/components/ui/WorkDetailModal';
import FloatingWorkCard from '@/components/ui/FloatingWorkCard';
import ContactSection, { type ContactSectionRefs } from '@/sections/ContactSection';

interface HeroShowcaseTransitionProps {
  loaderComplete?: boolean;
}

const SPACE_GROTESK_STYLE: React.CSSProperties = {
  fontFamily: "'Nohemi', sans-serif",
  fontWeight: 400,
  fontStyle: 'normal',
  letterSpacing: '-0.035em',
};

const INSTRUMENT_BOLD_STYLE: React.CSSProperties = {
  fontFamily: "'Harmond', Georgia, serif",
  fontStyle: 'normal',
  fontWeight: 600,
  letterSpacing: '0.01em',
};

const MANIFESTO_LINES = [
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

const QUOTE_LINE_1 = 'WE CRAFT IN MOTION\u00A0\u00A0\u00A0DESIGNED WITH OBSESSION\u00A0\u00A0\u00A0';
const QUOTE_LINE_2 = 'EVERY PIXEL INTENTIONAL\u00A0\u00A0\u00A0BEYOND THE ORDINARY\u00A0\u00A0\u00A0';

// Structural placeholders — 6 pure media cards (image/video) with varied horizontal ratios
// Cards 1–4 open full scrollable Case Study specimens; Cards 5–6 open compact Quick-View cards
const SELECTED_WORK_CARDS: WorkCardItem[] = [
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

const CARD_FLY_OUT_TARGETS = [
  { x: '-62vw', y: '-54vh', scale: 2.35, rot: -6 },
  { x: '4vw', y: '-65vh', scale: 2.55, rot: 3 },
  { x: '62vw', y: '-44vh', scale: 2.35, rot: 7 },
  { x: '-62vw', y: '44vh', scale: 2.3, rot: -5 },
  { x: '-6vw', y: '64vh', scale: 2.5, rot: 4 },
  { x: '62vw', y: '54vh', scale: 2.25, rot: -6 },
] as const;

interface FilmstripItem extends WorkCardItem {
  row: 0 | 1 | 2;
}

const OTHER_WORKS_FILMSTRIP: FilmstripItem[] = [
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

const FILMSTRIP_ROWS: { items: FilmstripItem[]; direction: 1 | -1; speed: number }[] = [
  { items: OTHER_WORKS_FILMSTRIP.filter((i) => i.row === 0), direction: 1, speed: 0.022 },
  { items: OTHER_WORKS_FILMSTRIP.filter((i) => i.row === 1), direction: -1, speed: 0.028 },
  { items: OTHER_WORKS_FILMSTRIP.filter((i) => i.row === 2), direction: 1, speed: 0.024 },
];

export default function HeroShowcaseTransition({ loaderComplete }: HeroShowcaseTransitionProps) {
  const { queenRefs } = useSharedQueen();
  const sectionRef = useRef<HTMLElement>(null);

  // Contact CTA stage inside the pinned obsidian dissolve
  const contactRefsRef = useRef<ContactSectionRefs>({
    stage: null,
    heading: null,
    leftHand: null,
    rightHand: null,
    ctaMeta: null,
    footerBar: null,
  });
  const transitionBgRef = useRef<HTMLDivElement>(null);

  // Continuous velocity-boosted marquee tracks (z-10, behind the shrunk Hero card)
  const marqueeGroupRef = useRef<HTMLDivElement>(null);
  const quote1TrackRef = useRef<HTMLDivElement>(null);
  const quote2TrackRef = useRef<HTMLDivElement>(null);

  // Unscaled Hero container so WebGL 3D Queen renders at 100% native DPR on Chrome & Firefox
  const heroCardRef = useRef<HTMLDivElement>(null);

  // Manifesto blocky wipe reveal
  const manifestoRef = useRef<HTMLDivElement>(null);
  const wipeBlockRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const manifestoTextRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Side-scrolling floating About track + background ghost parallax + signature stroke
  const aboutGhostRef = useRef<HTMLDivElement>(null);
  const aboutTrackRef = useRef<HTMLDivElement>(null);
  const aboutBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sigPathRefs = useRef<(SVGPathElement | null)[]>([]);

  // Selected Work (white shader stage, centered title, floating horizontal cards)
  const workTitleRef = useRef<HTMLDivElement>(null);
  const selectedWrapRef = useRef<HTMLSpanElement>(null);
  const selectedTextRef = useRef<HTMLSpanElement>(null);
  const selectedGapRef = useRef<HTMLSpanElement>(null);
  const workWordWrapRef = useRef<HTMLSpanElement>(null);
  const workWordUpperRef = useRef<HTMLSpanElement>(null);
  const workWordMorphRef = useRef<HTMLSpanElement>(null);
  const workStageRef = useRef<HTMLDivElement>(null);
  const workCardOuterRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const workCardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isWorkActiveRef = useRef(false);

  // Other Works (counter-scrolling velocity filmstrips on the same white topography shader)
  const otherWorksStageRef = useRef<HTMLDivElement>(null);
  const otherHeadingRef = useRef<HTMLHeadingElement>(null);
  const otherWordWrapRef = useRef<HTMLSpanElement>(null);
  const otherWordTextRef = useRef<HTMLSpanElement>(null);
  const otherGapRef = useRef<HTMLSpanElement>(null);
  const otherWorksSpanRef = useRef<HTMLSpanElement>(null);
  const otherSubtitleRef = useRef<HTMLDivElement>(null);
  const otherFilmGridRef = useRef<HTMLDivElement>(null);
  const filmRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const filmTrackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredFilmRowRef = useRef<number | null>(null);
  const [activeFilmRow, setActiveFilmRow] = useState<number | null>(null);
  const isOtherWorksActiveRef = useRef(false);
  const pointerSpeedYRef = useRef(0);
  const rowEnterTimersRef = useRef<(number | null)[]>(FILMSTRIP_ROWS.map(() => null));
  const rowDarkProxiesRef = useRef(
    FILMSTRIP_ROWS.map(() => ({
      top: 0,
      bot: 0,
      topSign: 0,
      botSign: 0,
      cursorX: 0.5,
    }))
  );

  const syncDarkBands = () => {
    const vh = Math.max(window.innerHeight, 1);
    const bands: [number, number, number, number][] = [];
    const curves: [number, number, number][] = [];

    rowDarkProxiesRef.current.forEach((proxy, idx) => {
      const row = filmRowRefs.current[idx];
      if (!row || Math.abs(proxy.bot - proxy.top) < 0.001) {
        bands.push([0, 0, 0, 0]);
        curves.push([proxy.cursorX, 0, 0]);
        return;
      }
      const rect = row.getBoundingClientRect();
      const rowMinY = Math.max(0, Math.min(1, 1 - rect.bottom / vh));
      const rowMaxY = Math.max(0, Math.min(1, 1 - rect.top / vh));
      const rowSpan = Math.max(rowMaxY - rowMinY, 0.001);

      const domTop = rect.top + proxy.top * rect.height;
      const domBot = rect.top + proxy.bot * rect.height;
      const fillBotUv = Math.max(0, Math.min(1, 1 - domBot / vh));
      const fillTopUv = Math.max(0, Math.min(1, 1 - domTop / vh));

      const topArc = proxy.topSign * Math.sin(Math.PI * proxy.top) * rowSpan * 0.44;
      const botArc = proxy.botSign * Math.sin(Math.PI * proxy.bot) * rowSpan * 0.44;

      bands.push([rowMinY, rowMaxY, fillBotUv, fillTopUv]);
      curves.push([proxy.cursorX, topArc, botArc]);
    });

    window.dispatchEvent(new CustomEvent('topo-dark-bands', { detail: { bands, curves } }));
  };

  const triggerRowFill = (rowIdx: number, fromTop: boolean, clientX: number, fast: boolean) => {
    const proxy = rowDarkProxiesRef.current[rowIdx];
    if (!proxy) return;
    hoveredFilmRowRef.current = rowIdx;
    setActiveFilmRow(rowIdx);
    gsap.killTweensOf(proxy);

    const vw = Math.max(window.innerWidth, 1);
    proxy.cursorX = Math.max(0.04, Math.min(0.96, clientX / vw));

    if (fromTop) {
      proxy.top = 0;
      proxy.bot = 0;
      proxy.topSign = 0;
      proxy.botSign = -1;
    } else {
      proxy.top = 1;
      proxy.bot = 1;
      proxy.topSign = 1;
      proxy.botSign = 0;
    }
    syncDarkBands();

    gsap.to(proxy, {
      top: 0,
      bot: 1,
      duration: fast ? 0.22 : 0.34,
      ease: 'power3.out',
      onUpdate: syncDarkBands,
      onComplete: () => {
        proxy.topSign = 0;
        proxy.botSign = 0;
        syncDarkBands();
      },
    });
  };

  const handleRowHoverEnter = (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => {
    const existingTimer = rowEnterTimersRef.current[rowIdx];
    if (existingTimer !== null) {
      window.clearTimeout(existingTimer);
      rowEnterTimersRef.current[rowIdx] = null;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const fromTop = e.clientY - rect.top < rect.height * 0.5;
    const enterX = e.clientX;
    const speedY = pointerSpeedYRef.current;

    // If cursor is whipping fast vertically across rows, require a tiny 45ms dwell
    // so intermediate rows never flash/ghost on their way to row 1 <-> row 3.
    if (speedY >= 0.85) {
      rowEnterTimersRef.current[rowIdx] = window.setTimeout(() => {
        rowEnterTimersRef.current[rowIdx] = null;
        triggerRowFill(rowIdx, fromTop, enterX, true);
      }, 45);
      return;
    }

    triggerRowFill(rowIdx, fromTop, enterX, false);
  };

  const handleRowHoverMove = (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => {
    const proxy = rowDarkProxiesRef.current[rowIdx];
    if (!proxy) return;
    const vw = Math.max(window.innerWidth, 1);
    proxy.cursorX = Math.max(0.04, Math.min(0.96, e.clientX / vw));
    if (gsap.isTweening(proxy)) syncDarkBands();
  };

  const handleRowHoverLeave = (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => {
    const pendingTimer = rowEnterTimersRef.current[rowIdx];
    if (pendingTimer !== null) {
      window.clearTimeout(pendingTimer);
      rowEnterTimersRef.current[rowIdx] = null;
      return;
    }

    if (hoveredFilmRowRef.current === rowIdx) {
      hoveredFilmRowRef.current = null;
    }
    setActiveFilmRow((prev) => (prev === rowIdx ? null : prev));

    const rect = e.currentTarget.getBoundingClientRect();
    const leavingTop = e.clientY - rect.top < rect.height * 0.5;
    const proxy = rowDarkProxiesRef.current[rowIdx];
    if (!proxy) return;

    const vw = Math.max(window.innerWidth, 1);
    proxy.cursorX = Math.max(0.04, Math.min(0.96, e.clientX / vw));
    gsap.killTweensOf(proxy);

    const targetFrac = leavingTop ? 0 : 1;
    proxy.topSign = leavingTop ? 0 : -0.82;
    proxy.botSign = leavingTop ? 0.82 : 0;

    gsap.to(proxy, {
      top: targetFrac,
      bot: targetFrac,
      duration: pointerSpeedYRef.current >= 0.85 ? 0.17 : 0.28,
      ease: 'power2.inOut',
      onUpdate: syncDarkBands,
      onComplete: () => {
        proxy.topSign = 0;
        proxy.botSign = 0;
        syncDarkBands();
      },
    });
  };

  const [expandedState, setExpandedState] = useState<{
    card: WorkCardItem;
    sourceEl: HTMLElement | null;
  } | null>(null);
  const isExpandedRef = useRef(false);
  isExpandedRef.current = expandedState !== null;
  const [sigPaths, setSigPaths] = useState<string[]>([]);
  const [sigViewBoxWidth, setSigViewBoxWidth] = useState(460);
  const sigFontSize = 62;
  const sigHeight = sigFontSize * 2.4;

  // Load Lastoria SVG glyph paths for final About signature stroke animation
  useEffect(() => {
    let cancelled = false;
    async function loadSignature() {
      try {
        const res = await fetch('/fonts/Lastoria/LastoriaBoldRegular.otf');
        if (!res.ok) return;
        const buffer = await res.arrayBuffer();
        const font = opentype.parse(buffer);
        const text = 'Aditya Sharma';
        let x = 8;
        const baseline = sigFontSize * 1.45;
        const paths: string[] = [];

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          const p = glyph.getPath(x, baseline, sigFontSize);
          paths.push(p.toPathData(3));
          const advance = glyph.advanceWidth ?? font.unitsPerEm;
          x += advance * (sigFontSize / font.unitsPerEm);
        }

        if (!cancelled) {
          setSigPaths(paths);
          setSigViewBoxWidth(x + 12);
        }
      } catch {
        // Fallback silently
      }
    }
    loadSignature();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 640;
    const heroTopoBg = document.getElementById('hero-topo-bg');
    const heroSolidWrap = document.getElementById('hero-solid-wrap');

    // Continuous marquee + velocity skew + per-card Selected Work + Other Works filmstrips
    let pos1 = -50;
    let pos2 = 0;
    const filmPositions = [-50, 0, -50];
    let scrollBoost = 0;
    let targetSkew = 0;
    let currentSkew = 0;
    let floatTime = 0;
    let pointerActive = false;
    let lastPointerTime = performance.now();
    const pointerClient = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    const perCardMotion = SELECTED_WORK_CARDS.map(() => ({
      rx: 0,
      ry: 0,
      px: 0,
      py: 0,
      gx: 50,
      gy: 50,
    }));

    const onWorkPointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      const now = performance.now();
      const dtMs = Math.max(now - lastPointerTime, 4);
      const instSpeedY = Math.abs(e.clientY - pointerClient.y) / dtMs;
      pointerSpeedYRef.current = pointerSpeedYRef.current * 0.4 + instSpeedY * 0.6;
      lastPointerTime = now;
      pointerActive = true;
      pointerClient.x = e.clientX;
      pointerClient.y = e.clientY;
    };
    const onWorkPointerLeave = () => {
      pointerActive = false;
    };
    window.addEventListener('pointermove', onWorkPointerMove, { passive: true });
    document.addEventListener('pointerleave', onWorkPointerLeave, { passive: true });

    const tickMotion = (_time: number, deltaMs: number) => {
      const dt = Math.min(deltaMs, 50) * 0.06;
      const baseSpeed1 = 0.032;
      const baseSpeed2 = 0.038;

      const totalSpeed1 = baseSpeed1 + scrollBoost * 0.06;
      const totalSpeed2 = baseSpeed2 + scrollBoost * 0.07;

      pos1 += totalSpeed1 * dt;
      pos2 -= totalSpeed2 * dt;

      if (pos1 > 0) pos1 -= 50;
      if (pos1 < -50) pos1 += 50;
      if (pos2 < -50) pos2 += 50;
      if (pos2 > 0) pos2 -= 50;

      scrollBoost *= Math.pow(0.91, dt);
      if (Math.abs(scrollBoost) < 0.001) scrollBoost = 0;

      if (quote1TrackRef.current) {
        quote1TrackRef.current.style.transform = `translate3d(${pos1.toFixed(3)}%, 0, 0)`;
      }
      if (quote2TrackRef.current) {
        quote2TrackRef.current.style.transform = `translate3d(${pos2.toFixed(3)}%, 0, 0)`;
      }

      // Smooth damped velocity skew on floating About blocks
      targetSkew *= Math.pow(0.86, dt);
      currentSkew += (targetSkew - currentSkew) * Math.min(1, 0.14 * dt);
      if (Math.abs(currentSkew) > 0.01 || Math.abs(targetSkew) > 0.01) {
        aboutBlockRefs.current.forEach((block) => {
          if (block) {
            block.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
          }
        });
      }

      // Individual per-card cursor follow + organic multi-harmonic idle buoyancy
      if (isWorkActiveRef.current && !isExpandedRef.current) {
        floatTime += 0.024 * dt;
        const maxRange = Math.max(window.innerWidth * 0.48, 420);

        workCardInnerRefs.current.forEach((inner, idx) => {
          const outer = workCardOuterRefs.current[idx];
          if (!inner || !outer) return;

          const depth = SELECTED_WORK_CARDS[idx]?.depth ?? 1;
          const state = perCardMotion[idx];
          const rect = outer.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;

          let targetRx = 0;
          let targetRy = 0;
          let targetPx = 0;
          let targetPy = 0;
          let targetGx = 50;
          let targetGy = 50;

          if (pointerActive) {
            const dx = pointerClient.x - cx;
            const dy = pointerClient.y - cy;
            const dist = Math.hypot(dx, dy);
            // Proximity falloff: cards closer to cursor react strongly & follow dramatically
            const proximity = Math.exp(-(dist * dist) / (maxRange * maxRange * 0.65));
            const normX = Math.max(-1, Math.min(1, dx / (rect.width * 1.15)));
            const normY = Math.max(-1, Math.min(1, dy / (rect.height * 1.25)));

            targetRy = normX * 16 * (0.35 + 0.65 * proximity);
            targetRx = -normY * 14 * (0.35 + 0.65 * proximity);
            targetPx = dx * 0.19 * proximity * depth;
            targetPy = dy * 0.19 * proximity * depth;
            targetGx = Math.max(0, Math.min(100, ((pointerClient.x - rect.left) / Math.max(rect.width, 1)) * 100));
            targetGy = Math.max(0, Math.min(100, ((pointerClient.y - rect.top) / Math.max(rect.height, 1)) * 100));
          }

          const lerpAmt = Math.min(1, 0.1 * dt);
          state.rx += (targetRx - state.rx) * lerpAmt;
          state.ry += (targetRy - state.ry) * lerpAmt;
          state.px += (targetPx - state.px) * lerpAmt;
          state.py += (targetPy - state.py) * lerpAmt;
          state.gx += (targetGx - state.gx) * lerpAmt;
          state.gy += (targetGy - state.gy) * lerpAmt;

          const floatY =
            Math.sin(floatTime * 1.15 + idx * 1.45) * 14 +
            Math.cos(floatTime * 0.65 + idx * 2.1) * 5;
          const floatX = Math.cos(floatTime * 0.85 + idx * 1.2) * 10;
          const floatRotZ = Math.sin(floatTime * 0.7 + idx * 1.7) * 1.8;

          inner.style.transform = `perspective(760px) translate3d(${(state.px + floatX).toFixed(2)}px, ${(state.py + floatY).toFixed(2)}px, 0) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg) rotateZ(${floatRotZ.toFixed(2)}deg)`;
          inner.style.setProperty('--gx', `${state.gx.toFixed(1)}%`);
          inner.style.setProperty('--gy', `${state.gy.toFixed(1)}%`);
        });
      }

      // Other Works velocity-boosted counter-scrolling filmstrips
      if (isOtherWorksActiveRef.current && !isExpandedRef.current) {
        FILMSTRIP_ROWS.forEach((row, idx) => {
          const slowFactor = hoveredFilmRowRef.current === idx ? 0.14 : 1;
          const delta =
            (row.speed * row.direction + scrollBoost * 0.045 * row.direction) *
            slowFactor *
            dt;
          filmPositions[idx] += delta;
          if (filmPositions[idx] > 0) filmPositions[idx] -= 50;
          if (filmPositions[idx] < -50) filmPositions[idx] += 50;
          const track = filmTrackRefs.current[idx];
          if (track) {
            track.style.transform = `translate3d(${filmPositions[idx].toFixed(3)}%, 0, 0)`;
          }
        });
      }
    };

    if (!prefersReducedMotion) {
      gsap.ticker.add(tickMotion);
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(manifestoRef.current, { opacity: 1, y: 0 });
        wipeBlockRefs.current.forEach((el) => el && gsap.set(el, { scaleX: 0 }));
        manifestoTextRefs.current.forEach((el) => el && gsap.set(el, { opacity: 1 }));
        const cRefs = contactRefsRef.current;
        if (cRefs.stage) cRefs.stage.style.pointerEvents = 'auto';
        gsap.set([cRefs.heading, cRefs.ctaMeta, cRefs.footerBar].filter(Boolean), {
          opacity: 1,
          xPercent: 0,
          yPercent: 0,
          y: 0,
          scale: 1,
        });
        if (cRefs.leftHand) gsap.set(cRefs.leftHand, { opacity: 1, xPercent: 0, yPercent: 0, rotate: 0 });
        if (cRefs.rightHand) gsap.set(cRefs.rightHand, { opacity: 1, xPercent: 0, yPercent: 0, rotate: 0 });
        return;
      }

      const cardScale = isMobile ? 0.54 : 0.34;
      const queenTargetScale = isMobile ? 0.86 : 0.84;

      // Initial states
      gsap.set(transitionBgRef.current, { opacity: 0 });
      gsap.set(marqueeGroupRef.current, { opacity: 0 });
      gsap.set(manifestoRef.current, { opacity: 1, y: '100vh' });
      gsap.set(aboutGhostRef.current, { opacity: 0, x: () => window.innerWidth * 0.25 });
      gsap.set(workTitleRef.current, { opacity: 0, scale: 0.92 });
      gsap.set(workWordWrapRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: 'center center',
      });
      gsap.set(selectedGapRef.current, {
        width: () =>
          selectedWrapRef.current
            ? (parseFloat(getComputedStyle(selectedWrapRef.current).fontSize) || 64) * 0.23
            : 14,
      });
      gsap.set(workWordUpperRef.current, { opacity: 1, color: '#C20E2D', scaleY: 1, filter: 'blur(0px)' });
      gsap.set(workWordMorphRef.current, { opacity: 0, scaleY: 0.88, filter: 'blur(4px)' });
      gsap.set(workStageRef.current, { pointerEvents: 'none' });
      workCardOuterRefs.current.forEach((card, idx) => {
        const from = SELECTED_WORK_CARDS[idx]?.entryFrom ?? { x: '55vw', y: '0vh' };
        if (card) gsap.set(card, { x: from.x, y: from.y, scale: 1, rotation: 0, opacity: 0 });
      });
      gsap.set(otherWorksStageRef.current, { y: '0vh', opacity: 1, pointerEvents: 'none' });
      gsap.set(otherWorksSpanRef.current, { opacity: 0 });
      gsap.set(otherWordWrapRef.current, { width: 0 });
      gsap.set(otherGapRef.current, { width: 0 });
      gsap.set(otherSubtitleRef.current, { opacity: 0, y: 18 });
      gsap.set(otherFilmGridRef.current, { y: '0vh', opacity: 1, visibility: 'hidden' });
      const rowClipProxies = FILMSTRIP_ROWS.map(() => ({ v: 50 }));
      filmRowRefs.current.forEach((row) => {
        if (row) {
          gsap.set(row, {
            clipPath: 'inset(0% 50% 0% 50%)',
            scaleY: 1,
            opacity: 1,
          });
        }
      });

      wipeBlockRefs.current.forEach((block) => {
        if (block) gsap.set(block, { scaleX: 0, transformOrigin: 'left center' });
      });
      manifestoTextRefs.current.forEach((txt) => {
        if (txt) gsap.set(txt, { opacity: 0 });
      });

      // Prepare About signature stroke paths
      const validSigPaths = sigPathRefs.current.filter(Boolean) as SVGPathElement[];
      validSigPaths.forEach((pathEl) => {
        const len = pathEl.getTotalLength() || 280;
        gsap.set(pathEl, {
          strokeDasharray: len,
          strokeDashoffset: len,
          fillOpacity: 0,
        });
      });

      // =========================================================================
      // UNIFIED PINNED TIMELINE
      // 0.0 -> 1.3: Card Stage — Hero shrinks to 0.34 card; Queen tilts right &
      //             morphs to white; bold red topography & marquees appear
      // 1.3 -> 2.2: Hold Card Stage
      // 2.2 -> 3.3: Card Stage scrolls UP; Manifesto rises & wipes in
      // 3.6 -> 4.35: Hold Manifesto
      // 4.35 -> 5.25: Manifesto scrolls UP with breathing space
      // 5.05 -> 9.0: Side-scrolling About one-liners (Right -> Left) + ghost
      //              parallax + velocity skew + animated Aditya Sharma signature
      // =========================================================================
      let lastWhiteSent = -1;
      let lastEatSent = -1;
      let lastLightSent: boolean | null = null;

      const syncWhiteBackdrop = (t: number) => {
        const raw = Math.max(0, Math.min(1, (t - 10.15) / 0.95));
        const w = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        if (w !== lastWhiteSent) {
          lastWhiteSent = w;
          window.dispatchEvent(
            new CustomEvent('topo-white-morph', {
              detail: { progress: w },
            })
          );
        }

        const eatRaw = Math.max(0, Math.min(1, (t - 15.8) / 1.6));
        const eat = eatRaw < 0.5 ? 2 * eatRaw * eatRaw : 1 - Math.pow(-2 * eatRaw + 2, 2) / 2;
        if (eat !== lastEatSent) {
          lastEatSent = eat;
          window.dispatchEvent(
            new CustomEvent('topo-obsidian-eat', {
              detail: { progress: eat },
            })
          );
        }

        const isLight = w >= 0.45 && eat < 0.52;
        if (isLight !== lastLightSent) {
          lastLightSent = isLight;
          window.dispatchEvent(
            new CustomEvent('nav-light-bg', {
              detail: { light: isLight },
            })
          );
        }
      };

      const masterTl = gsap.timeline({
        onUpdate: () => {
          const t = masterTl.time();
          syncWhiteBackdrop(t);
          const workInteractive = t >= 10.9 && t < 12.22;
          isWorkActiveRef.current = t >= 10.55 && t < 12.28;
          if (workStageRef.current) {
            workStageRef.current.style.pointerEvents = workInteractive ? 'auto' : 'none';
          }
          const otherInteractive = t >= 14.55 && t < 16.05;
          isOtherWorksActiveRef.current = t >= 14.15 && t < 17.35;
          if (!otherInteractive) {
            hoveredFilmRowRef.current = null;
            setActiveFilmRow((prev) => (prev !== null ? null : prev));
            rowEnterTimersRef.current.forEach((timerId, idx) => {
              if (timerId !== null) {
                window.clearTimeout(timerId);
                rowEnterTimersRef.current[idx] = null;
              }
            });
            let hadActiveBand = false;
            rowDarkProxiesRef.current.forEach((p) => {
              if (Math.abs(p.bot - p.top) > 0.001) {
                hadActiveBand = true;
                gsap.killTweensOf(p);
                p.top = 0;
                p.bot = 0;
                p.topSign = 0;
                p.botSign = 0;
              }
            });
            if (hadActiveBand) syncDarkBands();
          }
          if (otherWorksStageRef.current) {
            otherWorksStageRef.current.style.pointerEvents = otherInteractive ? 'auto' : 'none';
          }
          const contactStage = contactRefsRef.current.stage;
          if (contactStage) {
            contactStage.style.pointerEvents = t >= 17.5 ? 'auto' : 'none';
          }
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2050%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            syncWhiteBackdrop(masterTl.time());
          },
          onUpdate: (self) => {
            const v = self.getVelocity();
            const impulse = Math.max(-2.4, Math.min(2.4, v * 0.0012));
            if (Math.abs(impulse) > Math.abs(scrollBoost)) {
              scrollBoost = impulse;
            }
            // Subtle negative skew when scrolling down (moving leftward)
            targetSkew = Math.max(-2.6, Math.min(2.6, -v * 0.0011));
          },
        },
      });

      // Reveal bold red topography backdrop as soon as scroll starts
      masterTl.to(
        transitionBgRef.current,
        {
          opacity: 1,
          duration: 0.25,
          ease: 'none',
        },
        0
      );

      // Shrink Hero background & solid text without scaling Queen's parent
      if (heroTopoBg) {
        masterTl.fromTo(
          heroTopoBg,
          {
            scale: 1,
            filter: 'brightness(1) saturate(1)',
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0), 0 0 0 rgba(0, 0, 0, 0)',
          },
          {
            scale: cardScale,
            filter: 'brightness(0.42) saturate(0.7)',
            boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.22), 0 36px 100px rgba(0, 0, 0, 0.78)',
            duration: 1.3,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0
        );
      }

      if (heroSolidWrap) {
        masterTl.fromTo(
          heroSolidWrap,
          {
            scale: 1,
            opacity: 1,
            transformOrigin: 'center center',
          },
          {
            scale: cardScale,
            opacity: 0.35,
            duration: 1.3,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0
        );
      }

      if (queenRefs.current.maskContainer) {
        masterTl.fromTo(
          queenRefs.current.maskContainer,
          { opacity: 1 },
          {
            opacity: 0,
            duration: 0.35,
            ease: 'power1.out',
            immediateRender: false,
          },
          0.02
        );
      }

      const morphProxy = { t: 0 };
      masterTl.to(
        morphProxy,
        {
          t: 1,
          duration: 1.3,
          ease: 'power2.inOut',
          onUpdate: () => {
            window.dispatchEvent(
              new CustomEvent('queen-morph', {
                detail: { progress: morphProxy.t },
              })
            );
            if (queenRefs.current.wrapper) {
              gsap.set(queenRefs.current.wrapper, {
                scale: gsap.utils.interpolate(1, queenTargetScale, morphProxy.t),
                rotation: gsap.utils.interpolate(0, 6.5, morphProxy.t),
              });
            }
          },
        },
        0
      );

      masterTl.to(
        marqueeGroupRef.current,
        {
          opacity: 1,
          duration: 0.55,
          ease: 'power1.out',
        },
        0.25
      );

      // 2. Card Stage scrolls UP off the top while Manifesto rises behind it
      masterTl.to(
        [heroCardRef.current, marqueeGroupRef.current],
        {
          y: '-115vh',
          duration: 1.05,
          ease: 'power2.inOut',
        },
        2.2
      );

      masterTl.to(
        manifestoRef.current,
        {
          y: '0vh',
          duration: 1.08,
          ease: 'power2.inOut',
        },
        2.28
      );

      // 3. Obsidian Wipe Bars reveal Manifesto
      MANIFESTO_LINES.forEach((_, idx) => {
        const block = wipeBlockRefs.current[idx];
        const txt = manifestoTextRefs.current[idx];
        const startAt = 2.52 + idx * 0.11;

        if (block) {
          masterTl.to(
            block,
            {
              scaleX: 1,
              transformOrigin: 'left center',
              duration: 0.28,
              ease: 'power3.inOut',
            },
            startAt
          );

          if (txt) {
            masterTl.set(txt, { opacity: 1 }, startAt + 0.28);
          }

          masterTl.to(
            block,
            {
              scaleX: 0,
              transformOrigin: 'right center',
              duration: 0.34,
              ease: 'power3.inOut',
            },
            startAt + 0.3
          );
        } else if (txt) {
          masterTl.to(txt, { opacity: 1, duration: 0.28 }, startAt);
        }
      });

      // 4. Manifesto scrolls UP off screen with breathing space over red shader
      masterTl.to(
        manifestoRef.current,
        {
          y: '-115vh',
          duration: 0.9,
          ease: 'power2.inOut',
        },
        4.35
      );

      // 5. Deep background ghost parallax during About (ADITYA SHARMA  DESIGN & CODE)
      masterTl.to(
        aboutGhostRef.current,
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power1.out',
        },
        4.95
      );
      masterTl.to(
        aboutGhostRef.current,
        {
          x: () => {
            const ghost = aboutGhostRef.current;
            if (!ghost) return -window.innerWidth;
            return -Math.max(window.innerWidth * 0.8, ghost.scrollWidth - window.innerWidth * 0.85);
          },
          duration: 4.95,
          ease: 'none',
        },
        5.0
      );

      // 6. Side-scrolling Big 7-Beat About Track (Right -> Left)
      //    Stop precisely with Beat 7 centered in the viewport
      if (aboutTrackRef.current) {
        masterTl.fromTo(
          aboutTrackRef.current,
          { x: 0 },
          {
            x: () => {
              const track = aboutTrackRef.current;
              const lastBlock = aboutBlockRefs.current[6];
              if (!track) return 0;
              if (lastBlock) {
                const centerOffset = (window.innerWidth - lastBlock.offsetWidth) / 2;
                return -(lastBlock.offsetLeft - Math.max(24, centerOffset));
              }
              return -Math.max(0, track.scrollWidth - window.innerWidth);
            },
            duration: 4.8,
            ease: 'none',
          },
          5.05
        );
      }

      // 7. Scrubbed Lastoria SVG stroke-draw signature on final About frame (Beat 7)
      if (validSigPaths.length > 0) {
        masterTl.to(
          validSigPaths,
          {
            strokeDashoffset: 0,
            duration: 0.75,
            stagger: 0.04,
            ease: 'power1.inOut',
          },
          9.05
        );
        masterTl.to(
          validSigPaths,
          {
            fillOpacity: 1,
            duration: 0.25,
            ease: 'power1.out',
          },
          9.65
        );
      }

      // 8. About exits & Red Topography Shader morphs smoothly to White -> Selected Work
      masterTl.to(
        [aboutTrackRef.current, aboutGhostRef.current],
        {
          y: '-105vh',
          opacity: 0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        10.1
      );

      // Reveal centered Selected Work heading (topography shader shifts red -> white cleanly via masterTl)
      masterTl.to(
        workTitleRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.75,
          ease: 'power3.out',
        },
        10.55
      );

      // Float the 6 varied-ratio horizontal project cards in from their nearest viewport edge
      workCardOuterRefs.current.forEach((card, idx) => {
        if (!card) return;
        masterTl.to(
          card,
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          10.8 + idx * 0.14
        );
      });

      // 9. Selected Work -> Other Works:
      //    a) Camera flies forward: cards rush radially outward past all edges
      workCardOuterRefs.current.forEach((card, idx) => {
        if (!card) return;
        const exit = CARD_FLY_OUT_TARGETS[idx] ?? { x: '62vw', y: '-48vh', scale: 2.35, rot: 0 };
        const stagger = ((idx * 37) % 5) * 0.045;
        masterTl.to(
          card,
          {
            x: exit.x,
            y: exit.y,
            scale: exit.scale,
            rotation: exit.rot,
            duration: 0.85,
            ease: 'power2.in',
          },
          12.15 + stagger
        );
      });

      //    b) "SELECTED" shrinks right-to-left (width -> 0), keeping word gap intact until the tail end
      if (selectedWrapRef.current && selectedTextRef.current) {
        masterTl.fromTo(
          selectedWrapRef.current,
          { width: () => selectedTextRef.current?.offsetWidth ?? 0 },
          {
            width: 0,
            duration: 0.56,
            ease: 'power3.inOut',
            immediateRender: false,
          },
          12.75
        );
      }

      if (selectedGapRef.current && workTitleRef.current) {
        masterTl.fromTo(
          selectedGapRef.current,
          {
            width: () =>
              selectedWrapRef.current
                ? (parseFloat(getComputedStyle(selectedWrapRef.current).fontSize) || 64) * 0.23
                : 14,
          },
          {
            width: 0,
            duration: 0.24,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          13.07
        );
      }

      //    c) Centered "WORK" morphs into "Works" & glides to the #other-works heading anchor
      const getMorphDelta = () => {
        const titleEl = workTitleRef.current;
        const upperEl = workWordUpperRef.current;
        const headingEl = otherHeadingRef.current;
        const dstSpan = otherWorksSpanRef.current;
        if (!titleEl || !upperEl || !headingEl || !dstSpan) {
          return { x: 0, y: 0, scale: 0.55 };
        }
        const titleRect = titleEl.getBoundingClientRect();
        const headingRect = headingEl.getBoundingClientRect();
        const srcCenterX = titleRect.left + titleRect.width * 0.5;
        const srcCenterY = titleRect.top + titleRect.height * 0.5;
        const dstCenterX = headingRect.left + dstSpan.offsetWidth * 0.5;
        const dstCenterY = headingRect.top + dstSpan.offsetHeight * 0.5;
        const srcFontSize = parseFloat(getComputedStyle(upperEl).fontSize) || 100;
        const dstFontSize = parseFloat(getComputedStyle(dstSpan).fontSize) || 56;
        return {
          x: dstCenterX - srcCenterX,
          y: dstCenterY - srcCenterY,
          scale: dstFontSize / Math.max(srcFontSize, 1),
        };
      };

      if (workWordWrapRef.current) {
        masterTl.to(
          workWordWrapRef.current,
          {
            x: () => getMorphDelta().x,
            y: () => getMorphDelta().y,
            scale: () => getMorphDelta().scale,
            duration: 0.72,
            ease: 'power3.inOut',
          },
          13.52
        );
      }

      if (workWordUpperRef.current) {
        masterTl
          .to(
            workWordUpperRef.current,
            { color: '#090909', duration: 0.24, ease: 'power1.inOut' },
            13.52
          )
          .to(
            workWordUpperRef.current,
            { opacity: 0, scaleY: 0.88, filter: 'blur(5px)', duration: 0.09, ease: 'power2.in' },
            13.76
          );
      }

      if (workWordMorphRef.current) {
        masterTl.to(
          workWordMorphRef.current,
          { opacity: 1, scaleY: 1, filter: 'blur(0px)', duration: 0.09, ease: 'power2.out' },
          13.85
        );
      }

      //    d) Seamless handoff to #other-works heading & reverse expand "Other "
      masterTl
        .set(workTitleRef.current, { opacity: 0 }, 14.24)
        .set(otherWorksSpanRef.current, { opacity: 1 }, 14.24);

      if (otherGapRef.current && otherHeadingRef.current) {
        masterTl.fromTo(
          otherGapRef.current,
          { width: 0 },
          {
            width: () =>
              otherHeadingRef.current
                ? (parseFloat(getComputedStyle(otherHeadingRef.current).fontSize) || 56) * 0.23
                : 12,
            duration: 0.18,
            ease: 'power2.out',
            immediateRender: false,
          },
          14.24
        );
      }

      if (otherWordWrapRef.current && otherWordTextRef.current) {
        masterTl.fromTo(
          otherWordWrapRef.current,
          { width: 0 },
          {
            width: () => otherWordTextRef.current?.offsetWidth ?? 0,
            duration: 0.55,
            ease: 'power3.inOut',
            immediateRender: false,
          },
          14.24
        );
      }

      if (otherSubtitleRef.current) {
        masterTl.to(
          otherSubtitleRef.current,
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          14.32
        );
      }

      masterTl.set(otherFilmGridRef.current, { visibility: 'visible' }, 14.18);

      filmRowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const startAt = 14.22 + idx * 0.22;
        const clipProxy = rowClipProxies[idx];
        masterTl.to(
          clipProxy,
          {
            v: 0,
            duration: 0.48,
            ease: 'power3.out',
            onUpdate: () => {
              row.style.clipPath = `inset(0% ${clipProxy.v.toFixed(2)}% 0% ${clipProxy.v.toFixed(2)}%)`;
            },
          },
          startAt
        );
      });

      // Hold Other Works cleanly before the obsidian island eat drops into Contact
      masterTl.to({}, { duration: 0.6 }, 15.2);

      // 5c. Hard-edged obsidian islands eat Other Works (15.8 -> 17.4), then directly reveal Contact CTA
      const cRefs = contactRefsRef.current;
      if (cRefs.heading) gsap.set(cRefs.heading, { y: 28, opacity: 0 });
      if (cRefs.leftHand) gsap.set(cRefs.leftHand, { xPercent: -48, yPercent: 18, rotate: -6, opacity: 0 });
      if (cRefs.rightHand) gsap.set(cRefs.rightHand, { xPercent: 48, yPercent: -18, rotate: 6, opacity: 0 });
      if (cRefs.ctaMeta) gsap.set(cRefs.ctaMeta, { y: 14, opacity: 0 });
      if (cRefs.footerBar) gsap.set(cRefs.footerBar, { opacity: 0 });

      // 17.35 -> 17.9: "Get in touch" fades in directly over obsidian topography
      if (cRefs.heading) {
        masterTl.to(
          cRefs.heading,
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          17.35
        );
      }

      // 17.85 -> 18.65: Hands arrive smoothly from the sides over "Get in touch"
      if (cRefs.leftHand) {
        masterTl.to(
          cRefs.leftHand,
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
          17.85
        );
      }
      if (cRefs.rightHand) {
        masterTl.to(
          cRefs.rightHand,
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
          17.85
        );
      }

      // 18.35 -> 18.85: Email CTA and footer bar settle
      const ctaMetaTargets = [cRefs.ctaMeta, cRefs.footerBar].filter(Boolean);
      if (ctaMetaTargets.length > 0) {
        masterTl.to(
          ctaMetaTargets,
          { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
          18.35
        );
      }

      // Hold cleanly on completed CTA
      masterTl.to({}, { duration: 0.45 }, 18.85);
    }, sectionRef);

    return () => {
      gsap.ticker.remove(tickMotion);
      window.removeEventListener('pointermove', onWorkPointerMove);
      document.removeEventListener('pointerleave', onWorkPointerLeave);
      rowEnterTimersRef.current.forEach((timerId, idx) => {
        if (timerId !== null) {
          window.clearTimeout(timerId);
          rowEnterTimersRef.current[idx] = null;
        }
      });
      rowDarkProxiesRef.current.forEach((p) => gsap.killTweensOf(p));
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === sectionRef.current) {
          st.kill();
        }
      });
    };
  }, [queenRefs, sigPaths]);

  return (
    <section
      ref={sectionRef}
      id="hero-showcase"
      className="relative w-full h-screen h-[100dvh] bg-[#090909] text-foreground overflow-hidden select-none"
      aria-label="Hero and Editorial Showcase"
    >
      {/* ===================================================================== */}
      {/* 0. Bold Red Topography Backdrop (z-0, hidden at scrollY=0)            */}
      {/* ===================================================================== */}
      <div
        ref={transitionBgRef}
        className="absolute inset-0 z-0 pointer-events-none bg-[#C20E2D]"
        aria-hidden="true"
      >
        <TopographicShaderBackground id="transition-topo-bg" variant="crimson" />
      </div>

      {/* ===================================================================== */}
      {/* 1. Autonomous Velocity-Boosted Dual Marquee Quotes (z-10)             */}
      {/* ===================================================================== */}
      <div
        ref={marqueeGroupRef}
        className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center gap-4 sm:gap-7 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <div className="w-full overflow-hidden bg-white py-2 sm:py-2.5 flex items-center">
          <div ref={quote1TrackRef} className="flex items-center w-max will-change-transform">
            <span
              className="text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] uppercase whitespace-nowrap text-[#090909] leading-[0.82] translate-y-[0.105em] pr-4"
              style={INSTRUMENT_BOLD_STYLE}
            >
              {QUOTE_LINE_1}
              {QUOTE_LINE_1}
            </span>
            <span
              className="text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] uppercase whitespace-nowrap text-[#090909] leading-[0.82] translate-y-[0.105em] pr-4"
              style={INSTRUMENT_BOLD_STYLE}
            >
              {QUOTE_LINE_1}
              {QUOTE_LINE_1}
            </span>
          </div>
        </div>

        <div className="w-full overflow-hidden bg-[#090909] py-2 sm:py-2.5 flex items-center">
          <div ref={quote2TrackRef} className="flex items-center w-max will-change-transform">
            <span
              className="text-[9.5vw] sm:text-[7vw] lg:text-[5.6vw] uppercase whitespace-nowrap text-white leading-[0.84] translate-y-[0.085em] pr-4"
              style={SPACE_GROTESK_STYLE}
            >
              {QUOTE_LINE_2}
              {QUOTE_LINE_2}
            </span>
            <span
              className="text-[9.5vw] sm:text-[7vw] lg:text-[5.6vw] uppercase whitespace-nowrap text-white leading-[0.84] translate-y-[0.085em] pr-4"
              style={SPACE_GROTESK_STYLE}
            >
              {QUOTE_LINE_2}
              {QUOTE_LINE_2}
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. Hero & Card Stage (z-20)                                           */}
      {/* ===================================================================== */}
      <div
        ref={heroCardRef}
        className="absolute inset-0 z-20 w-full h-full overflow-visible will-change-transform"
      >
        <Hero loaderComplete={loaderComplete} hideNav />
      </div>

      {/* ===================================================================== */}
      {/* 3. Manifesto Stage (z-30)                                             */}
      {/* ===================================================================== */}
      <div
        ref={manifestoRef}
        className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center px-3 sm:px-6 md:px-10 will-change-transform"
      >
        <div className="w-[95vw] max-w-[1700px] flex flex-col items-center text-center gap-0.5 sm:gap-1">
          {MANIFESTO_LINES.map((line, lineIdx) => (
            <div key={lineIdx} className="relative inline-block overflow-hidden py-0.5 px-2">
              <span
                ref={(el) => {
                  manifestoTextRefs.current[lineIdx] = el;
                }}
                className="block text-[9.2vw] sm:text-[7.6vw] md:text-[6.6vw] lg:text-[6.1vw] xl:text-[5.8vw] leading-[0.98] uppercase"
              >
                {line.parts.map((part, pIdx) => (
                  <span
                    key={pIdx}
                    className={part.serif ? 'text-[#090909]' : 'text-white'}
                    style={part.serif ? INSTRUMENT_BOLD_STYLE : SPACE_GROTESK_STYLE}
                  >
                    {part.text}
                  </span>
                ))}
              </span>

              <span
                ref={(el) => {
                  wipeBlockRefs.current[lineIdx] = el;
                }}
                className="absolute inset-0 bg-[#090909] pointer-events-none will-change-transform"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4a. Deep Ghost Parallax Layer Behind About (z-10, ~0.4x speed)        */}
      {/* ===================================================================== */}
      <div
        ref={aboutGhostRef}
        className="w-max absolute inset-y-0 left-0 z-10 flex items-center pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <span
          className="text-[24vw] sm:text-[18vw] leading-none uppercase whitespace-nowrap text-[#090909]/[0.12] tracking-tighter pr-[10vw]"
          style={SPACE_GROTESK_STYLE}
        >
          ADITYA SHARMA &nbsp; DESIGN &amp; CODE
        </span>
      </div>

      {/* ===================================================================== */}
      {/* 4b. Side-Scrolling Full-Viewport About Track (z-30)                   */}
      {/* ===================================================================== */}
      <div
        id="about"
        ref={aboutTrackRef}
        className="absolute inset-y-0 left-0 z-30 flex items-stretch gap-[22vw] sm:gap-[24vw] pl-[105vw] pr-[10vw] sm:pr-[14vw] pointer-events-none will-change-transform"
      >
        {/* Beat 1: Full-Height Takeover — Top-Anchored About + Bottom-Anchored Role */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[0] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[78vw] flex flex-col justify-between pt-[13vh] pb-[12vh] will-change-transform"
        >
          <h2
            className="text-[clamp(5.5rem,17vw,15rem)] leading-[0.82] tracking-[-0.03em] text-white whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            About
          </h2>
          <p
            className="self-end text-right text-[clamp(2.2rem,5.4vw,5.2rem)] leading-[0.94] uppercase text-[#090909]"
            style={SPACE_GROTESK_STYLE}
          >
            DESIGNER &amp; <br />
            CREATIVE DEVELOPER.
          </p>
        </div>

        {/* Beat 2: Full-Screen Diagonal Typography Takeover */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[1] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[78vw] flex flex-col justify-between py-[13vh] will-change-transform"
        >
          <span
            className="text-[clamp(3rem,8.5vw,8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            SHARP
          </span>
          <span
            className="self-center text-[clamp(3.6rem,11.5vw,11rem)] leading-[0.85] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            TYPOGRAPHY
          </span>
          <span
            className="self-end text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            MEETS LIVE CODE.
          </span>
        </div>

        {/* Beat 3: Code That Paints Light & Depth */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[2] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[76vw] flex flex-col justify-between py-[14vh] will-change-transform"
        >
          <span
            className="self-start text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            CODE THAT{' '}
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              PAINTS
            </span>
          </span>
          <span
            className="self-end text-[clamp(3.2rem,9.8vw,9.2rem)] leading-[0.86] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            LIGHT &amp; DEPTH.
          </span>
        </div>

        {/* Beat 4: Staggered Upper-Left / Lower-Right Screen Split */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[3] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[78vw] flex flex-col justify-center gap-[12vh] will-change-transform"
        >
          <p
            className="self-start text-[clamp(2.6rem,7.6vw,7.2rem)] leading-[0.9] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            CRAFTED WITH{' '}
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              PURPOSE
            </span>
            .
          </p>
          <p
            className="self-end text-[clamp(2.6rem,7.6vw,7.2rem)] leading-[0.9] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            DRIVEN BY{' '}
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              DETAIL
            </span>
            .
          </p>
        </div>

        {/* Beat 5: Full-Screen Sweeping Takeover */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[4] = el;
          }}
          className="shrink-0 h-full w-[86vw] sm:w-[74vw] flex flex-col justify-between py-[14vh] will-change-transform"
        >
          <span
            className="self-start text-[clamp(2.8rem,8.5vw,8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            MOTION THAT
          </span>
          <span
            className="self-end text-[clamp(4rem,13vw,12rem)] leading-[0.82] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            FEELS
          </span>
          <span
            className="self-start text-[clamp(2.8rem,8.5vw,8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            NATURAL.
          </span>
        </div>

        {/* Beat 6: Built to Feel Effortless */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[5] = el;
          }}
          className="shrink-0 h-full w-[86vw] sm:w-[74vw] flex flex-col justify-between py-[15vh] will-change-transform"
        >
          <span
            className="self-end text-[clamp(2.8rem,8.2vw,7.8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            BUILT TO FEEL
          </span>
          <span
            className="self-start text-[clamp(3.8rem,12vw,11.2rem)] leading-[0.84] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            EFFORTLESS.
          </span>
        </div>

        {/* Beat 7 (Final Stop): Centered Full-Viewport Takeover + Live Signature */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[6] = el;
          }}
          className="shrink-0 h-full w-[90vw] sm:w-[82vw] max-w-[1160px] flex flex-col justify-center items-center text-center gap-4 sm:gap-6 will-change-transform"
        >
          <span
            className="text-[clamp(2.5rem,7.2vw,6.8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            SIMPLE IDEAS.
          </span>
          <span
            className="text-[clamp(2.5rem,7.2vw,6.8rem)] leading-[0.86] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              UNFORGETTABLE
            </span>{' '}
            EXECUTION.
          </span>

          <div className="w-[260px] sm:w-[340px] md:w-[400px] pt-6 sm:pt-8">
            <svg
              viewBox={`0 0 ${sigViewBoxWidth} ${sigHeight}`}
              className="w-full h-auto overflow-visible"
              fill="none"
            >
              {sigPaths.map((d, i) => (
                <path
                  key={i}
                  ref={(el) => {
                    sigPathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="#090909"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="#090909"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 5. Selected Work Stage (z-20 title + z-30 floating horizontal cards)  */}
      {/* ===================================================================== */}
      <div
        id="work"
        ref={workStageRef}
        className="absolute inset-0 z-30 overflow-hidden"
        aria-label="Selected Work"
      >
        {/* Centered Editorial Title behind the floating cards */}
        <div
          ref={workTitleRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center pointer-events-none px-4"
        >
          <h2
            className="inline-flex items-baseline justify-center text-[clamp(2.8rem,8.2vw,7.8rem)] leading-[0.9] uppercase tracking-[-0.02em]"
            style={INSTRUMENT_BOLD_STYLE}
          >
            <span
              ref={selectedWrapRef}
              className="inline-flex justify-start overflow-hidden whitespace-nowrap align-baseline"
            >
              <span ref={selectedTextRef} className="inline-block text-[#090909]">
                SELECTED
              </span>
            </span>
            <span
              ref={selectedGapRef}
              aria-hidden="true"
              className="inline-block overflow-hidden whitespace-nowrap align-baseline"
            >
              &nbsp;
            </span>
            <span
              ref={workWordWrapRef}
              className="relative inline-flex items-baseline justify-center will-change-transform"
            >
              <span ref={workWordUpperRef} className="inline-block text-[#C20E2D]">
                WORK
              </span>
              <span
                ref={workWordMorphRef}
                className="inline-block text-[#090909] uppercase leading-[0.95] whitespace-nowrap absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ ...INSTRUMENT_BOLD_STYLE, opacity: 0 }}
              >
                Works
              </span>
            </span>
          </h2>
        </div>

        {/* Varied-Ratio Floating Media-Only Horizontal Cards */}
        <div className="relative z-20 w-full h-full">
          {SELECTED_WORK_CARDS.map((card, idx) => (
            <button
              key={card.id}
              ref={(el) => {
                workCardOuterRefs.current[idx] = el;
              }}
              type="button"
              onClick={() =>
                setExpandedState({
                  card,
                  sourceEl: workCardInnerRefs.current[idx],
                })
              }
              aria-label={`Inspect ${card.title}`}
              className={`absolute ${card.positionClass} cursor-pointer focus:outline-none will-change-transform group`}
            >
              <FloatingWorkCard
                card={card}
                innerRef={(el) => {
                  workCardInnerRefs.current[idx] = el;
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 5b. Other Works Filmstrips (z-30, continues on White Topo Shader)     */}
      {/* ===================================================================== */}
      <div
        id="other-works"
        ref={otherWorksStageRef}
        className="absolute inset-0 z-30 flex flex-col justify-center gap-10 sm:gap-14 md:gap-16 overflow-hidden pt-16 pb-6"
        aria-label="Other Works and Experiments"
      >
        <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-12 md:px-16 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2
            ref={otherHeadingRef}
            className="inline-flex items-baseline whitespace-nowrap uppercase text-[clamp(3.1rem,6.6vw,6.25rem)] leading-[0.9] tracking-[-0.02em] text-[#090909]"
            style={INSTRUMENT_BOLD_STYLE}
          >
            <span
              ref={otherWordWrapRef}
              className="inline-flex justify-start overflow-hidden whitespace-nowrap align-baseline"
            >
              <span ref={otherWordTextRef} className="inline-block">
                Other
              </span>
            </span>
            <span
              ref={otherGapRef}
              aria-hidden="true"
              className="inline-block overflow-hidden whitespace-nowrap align-baseline"
            >
              &nbsp;
            </span>
            <span ref={otherWorksSpanRef} className="inline-block">
              Works
            </span>
          </h2>
          <div
            ref={otherSubtitleRef}
            className="flex flex-col sm:items-end sm:text-right gap-2"
          >
            <span
              className="block w-8 h-[2px] bg-[#F00038]"
              aria-hidden="true"
            />
            <p
              className="text-sm sm:text-base leading-snug text-[#27272B] max-w-[36ch]"
              style={{ fontFamily: "'Geist', sans-serif" }}
            >
              Motion studies, shader tests, and creative detours. Select any frame to inspect.
            </p>
          </div>
        </div>

        <div
          ref={otherFilmGridRef}
          className="flex flex-col select-none will-change-transform"
        >
          {FILMSTRIP_ROWS.map((row, rowIdx) => {
            const isRowActive = activeFilmRow === rowIdx;
            return (
              <div
                key={rowIdx}
                ref={(el) => {
                  filmRowRefs.current[rowIdx] = el;
                }}
                className={`w-full overflow-hidden py-3.5 sm:py-5 border-t last:border-b bg-transparent transition-[border-color] duration-200 ease-out will-change-[clip-path] ${
                  isRowActive ? 'border-white/15' : 'border-[#090909]/14'
                }`}
                onMouseEnter={(e) => handleRowHoverEnter(rowIdx, e)}
                onMouseMove={(e) => handleRowHoverMove(rowIdx, e)}
                onMouseLeave={(e) => handleRowHoverLeave(rowIdx, e)}
              >
                <div
                  ref={(el) => {
                    filmTrackRefs.current[rowIdx] = el;
                  }}
                  className="flex w-max will-change-transform"
                >
                  {(['a', 'b'] as const).map((copyKey) => (
                    <div
                      key={copyKey}
                      className="flex items-center shrink-0 gap-8 sm:gap-12 pr-8 sm:pr-12"
                    >
                      {row.items.map((item) => (
                        <button
                          key={`${copyKey}-${item.id}`}
                          type="button"
                          onClick={(e) => {
                            const mediaEl = e.currentTarget.querySelector(
                              '[data-film-media]'
                            ) as HTMLElement | null;
                            setExpandedState({
                              card: item,
                              sourceEl: mediaEl || e.currentTarget,
                            });
                          }}
                          className="group/item flex items-center gap-5 sm:gap-8 cursor-pointer focus:outline-none text-left"
                        >
                          <span
                            className={`text-[clamp(2rem,4.6vw,4.25rem)] leading-none uppercase whitespace-nowrap transition-colors ${
                              isRowActive
                                ? 'text-white duration-180 group-hover/item:!text-[#F00038]'
                                : 'text-[#090909] duration-140'
                            }`}
                            style={{ fontFamily: "'Nohemi', sans-serif", fontWeight: 400 }}
                          >
                            {item.title}
                          </span>

                          <div
                            data-film-media
                            className={`w-[140px] sm:w-[195px] md:w-[235px] aspect-[16/9] shrink-0 overflow-hidden p-[4px] backdrop-blur-sm border shadow-[0_12px_32px_rgba(9,9,9,0.14)] transition-[transform,border-color,background-color] duration-200 group-hover/item:scale-[1.04] ${
                              isRowActive
                                ? 'bg-white/10 border-white/25 group-hover/item:!border-[#F00038]'
                                : 'bg-white/25 border-[#090909]/15'
                            }`}
                          >
                            <div
                              className="w-full h-full"
                              style={{ background: item.accentGradient }}
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 5c. Obsidian Island Eat Transition Into Black Contact State           */}
      {/* ===================================================================== */}
      <div
        className="pointer-events-none absolute inset-0 z-[35] overflow-hidden"
        aria-hidden="true"
      >
        <TopographicShaderBackground id="contact-eat-bg" variant="obsidian-dissolve" />
      </div>

      {/* ===================================================================== */}
      {/* 5d. Contact CTA Directly Over Obsidian Island Dissolve (z-[38])       */}
      {/* ===================================================================== */}
      <ContactSection contactRefs={contactRefsRef} />

      {/* ===================================================================== */}
      {/* 6. Physically Expanded Case Study / Quick-View Specimen (FLIP)        */}
      {/* ===================================================================== */}
      {expandedState && (
        <WorkDetailModal
          card={expandedState.card}
          sourceEl={expandedState.sourceEl}
          onClosed={() => setExpandedState(null)}
        />
      )}
    </section>
  );
}
