import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ProjectItem {
  id: string;
  title: string;
  discipline: string;
  year: string;
  summary: string;
  deliverables: string[];
  surfaceStyle: React.CSSProperties;
}

// Structural placeholders ready to be swapped with Aditya's real projects & media
const PROJECTS: ProjectItem[] = [
  {
    id: 'project-one',
    title: 'Editorial Commerce Flagship',
    discipline: 'Art Direction & Frontend',
    year: '2026',
    summary:
      'Placeholder case study slot for an editorial storefront or brand flagship. Replace this copy, preview frame, and stack list with your live project details.',
    deliverables: ['React', 'TypeScript', 'GSAP', 'Design System'],
    surfaceStyle: {
      background:
        'radial-gradient(circle at 28% 32%, #C20E2D 0%, #3A050F 48%, #0F0F12 100%)',
    },
  },
  {
    id: 'project-two',
    title: 'Real-Time Shader Canvas',
    discipline: 'WebGL & Creative Coding',
    year: '2026',
    summary:
      'Placeholder case study slot for an interactive 3D or GLSL-led browser experience. Swap in your real capture, problem framing, and deployment link.',
    deliverables: ['Three.js', 'GLSL', 'TypeScript', 'Vite'],
    surfaceStyle: {
      background:
        'linear-gradient(140deg, #1E1E24 0%, #0B0B0D 52%, #C20E2D 135%)',
    },
  },
  {
    id: 'project-three',
    title: 'Interactive Product System',
    discipline: 'Product Design & Engineering',
    year: '2025',
    summary:
      'Placeholder case study slot for a product interface or design system build. Ready for real screenshots and project outcomes.',
    deliverables: ['Design Systems', 'React', 'Tailwind CSS', 'Figma'],
    surfaceStyle: {
      background:
        'radial-gradient(circle at 72% 68%, #F5F4F0 0%, #3B3B42 28%, #0E0E11 85%)',
    },
  },
  {
    id: 'project-four',
    title: 'Motion & Typography Lab',
    discipline: 'Experimental Frontends',
    year: '2025',
    summary:
      'Placeholder case study slot for kinetic typography studies, micro-interactions, and standalone creative experiments.',
    deliverables: ['GSAP', 'Canvas', 'OpenType.js'],
    surfaceStyle: {
      background:
        'radial-gradient(circle at 50% 45%, #C20E2D 0%, #160408 58%, #090909 100%)',
    },
  },
];

export default function SelectedWorkSection() {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [openDrawerProject, setOpenDrawerProject] = useState<ProjectItem | null>(null);

  const selectedProject = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  useEffect(() => {
    if (!openDrawerProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDrawerProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openDrawerProject]);

  return (
    <section
      id="work"
      data-section="work"
      aria-label="Selected Work"
      className="relative z-30 w-full bg-[#090909] text-white px-6 sm:px-12 md:px-16 lg:px-24 py-28 sm:py-36"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Sticky Project Selector & Concise Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2
              className="text-[clamp(2.75rem,4.5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] text-white"
              style={{ fontFamily: "'Harmond', Georgia, serif", fontWeight: 600 }}
            >
              Selected Work
            </h2>
            <p
              className="text-sm text-white/55 max-w-[38ch]"
              style={{ fontFamily: "'Geist', sans-serif" }}
            >
              Placeholder slots ready for your flagship case studies. Select a title to inspect.
            </p>
          </div>

          <nav aria-label="Project list" className="flex flex-col">
            {PROJECTS.map((project) => {
              const isActive = project.id === selectedProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setSelectedId(project.id)}
                  onFocus={() => setSelectedId(project.id)}
                  onClick={() => setOpenDrawerProject(project)}
                  className={`group text-left py-4 pl-4 border-l-2 transition-all duration-200 cursor-pointer flex items-baseline justify-between gap-4 ${
                    isActive
                      ? 'border-[#C20E2D] opacity-100'
                      : 'border-white/10 opacity-45 hover:opacity-80'
                  }`}
                >
                  <span
                    className="text-xl sm:text-2xl tracking-[-0.02em] text-white"
                    style={{ fontFamily: "'Nohemi', 'Geist', sans-serif", fontWeight: 400 }}
                  >
                    {project.title}
                  </span>
                  <span
                    className="text-xs text-white/60 shrink-0"
                    style={{ fontFamily: "'Geist', sans-serif" }}
                  >
                    {project.year}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-4">
            <p
              className="text-sm sm:text-[15px] text-white/70 leading-relaxed max-w-[44ch]"
              style={{ fontFamily: "'Geist', sans-serif" }}
            >
              {selectedProject.summary}
            </p>
            <div>
              <button
                type="button"
                onClick={() => setOpenDrawerProject(selectedProject)}
                className="px-5 py-2.5 bg-white text-[#090909] text-sm font-medium hover:bg-[#C20E2D] hover:text-white transition-colors duration-200 cursor-pointer"
                style={{ fontFamily: "'Geist', sans-serif" }}
              >
                Inspect case study
              </button>
            </div>
          </div>
        </div>

        {/* Right: Large Dedicated Visual Stage */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => setOpenDrawerProject(selectedProject)}
            className="group relative w-full aspect-[16/11] overflow-hidden border border-white/15 text-left cursor-pointer"
            style={selectedProject.surfaceStyle}
            aria-label={`Inspect ${selectedProject.title}`}
          >
            {/* Subtle architectural crosshair & active project title inside stage */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

            <div className="relative z-10 h-full p-6 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-white/70" style={{ fontFamily: "'Geist', sans-serif" }}>
                <span>{selectedProject.discipline}</span>
                <span>{selectedProject.year}</span>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs text-white/60" style={{ fontFamily: "'Geist', sans-serif" }}>
                  Placeholder visual canvas
                </span>
                <h3
                  className="text-3xl sm:text-5xl leading-[1.0] tracking-[-0.02em] text-white"
                  style={{ fontFamily: "'Harmond', Georgia, serif", fontWeight: 600 }}
                >
                  {selectedProject.title}
                </h3>
              </div>
            </div>
          </button>

          <div
            className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-white/55 pt-1"
            style={{ fontFamily: "'Geist', sans-serif" }}
          >
            <span>{selectedProject.deliverables.join(', ')}</span>
            <span>Click canvas to inspect</span>
          </div>
        </div>
      </div>

      {/* Case Study Slide-Over Drawer */}
      {openDrawerProject &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={openDrawerProject.title}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex justify-end"
            onClick={() => setOpenDrawerProject(null)}
          >
            <div
              className="w-full max-w-xl h-full bg-[#090909] border-l border-white/15 p-7 sm:p-12 flex flex-col justify-between overflow-y-auto text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-7">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="text-sm text-white/60" style={{ fontFamily: "'Geist', sans-serif" }}>
                    {openDrawerProject.discipline}, {openDrawerProject.year}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenDrawerProject(null)}
                    className="p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close case study"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div
                  className="w-full aspect-[16/10] border border-white/15 flex items-end p-5"
                  style={openDrawerProject.surfaceStyle}
                >
                  <span className="text-xs text-white/75 bg-black/70 px-3 py-1" style={{ fontFamily: "'Geist', sans-serif" }}>
                    Placeholder preview frame
                  </span>
                </div>

                <h3
                  className="text-3xl sm:text-4xl leading-tight tracking-[-0.02em]"
                  style={{ fontFamily: "'Harmond', Georgia, serif", fontWeight: 600 }}
                >
                  {openDrawerProject.title}
                </h3>

                <p
                  className="text-base text-white/75 leading-[1.68] max-w-[56ch]"
                  style={{ fontFamily: "'Geist', sans-serif" }}
                >
                  {openDrawerProject.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {openDrawerProject.deliverables.map((item) => (
                    <span
                      key={item}
                      className="text-xs border border-white/20 px-3 py-1.5 text-white/80"
                      style={{ fontFamily: "'Geist', sans-serif" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs text-white/45" style={{ fontFamily: "'Geist', sans-serif" }}>
                  Ready for live URL and assets
                </span>
                <button
                  type="button"
                  onClick={() => setOpenDrawerProject(null)}
                  className="px-5 py-2 bg-white text-[#090909] text-sm font-medium hover:bg-[#C20E2D] hover:text-white transition-colors cursor-pointer"
                  style={{ fontFamily: "'Geist', sans-serif" }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
