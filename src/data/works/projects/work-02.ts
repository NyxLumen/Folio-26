import type { WorkProject } from '../types';

export const work02: WorkProject = {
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
  accentGradient:
    'linear-gradient(135deg, #2D2D36 0%, #0D0D10 55%, #C20E2D 135%)',
  secondaryGradient:
    'radial-gradient(circle at 60% 40%, #C20E2D 0%, #1F1F24 55%, #090909 100%)',
};
