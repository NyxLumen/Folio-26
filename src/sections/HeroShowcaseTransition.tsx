import { useEffect, useRef, useState } from 'react';
import * as opentype from 'opentype.js';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import Hero from '@/sections/Hero';
import { useSharedQueen } from '@/context/SharedQueenContext';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';

interface HeroShowcaseTransitionProps {
  loaderComplete?: boolean;
}

const SPACE_GROTESK_STYLE: React.CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  fontStyle: 'normal',
  letterSpacing: '-0.035em',
};

const INSTRUMENT_BOLD_STYLE: React.CSSProperties = {
  fontFamily: "'Instrument Serif', serif",
  fontStyle: 'normal',
  fontWeight: 700,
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

export default function HeroShowcaseTransition({ loaderComplete }: HeroShowcaseTransitionProps) {
  const { queenRefs } = useSharedQueen();
  const sectionRef = useRef<HTMLElement>(null);

  // Bold red topography backdrop (hidden at scrollY=0 so zero red bleeds around Hero)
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

    // Continuous marquee + velocity-reactive About skew state
    let pos1 = -50;
    let pos2 = 0;
    let scrollBoost = 0;
    let targetSkew = 0;
    let currentSkew = 0;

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
    };

    if (!prefersReducedMotion) {
      gsap.ticker.add(tickMotion);
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(manifestoRef.current, { opacity: 1, y: 0 });
        wipeBlockRefs.current.forEach((el) => el && gsap.set(el, { scaleX: 0 }));
        manifestoTextRefs.current.forEach((el) => el && gsap.set(el, { opacity: 1 }));
        return;
      }

      const cardScale = isMobile ? 0.54 : 0.34;
      const queenTargetScale = isMobile ? 0.86 : 0.84;

      // Initial states
      gsap.set(transitionBgRef.current, { opacity: 0 });
      gsap.set(marqueeGroupRef.current, { opacity: 0 });
      gsap.set(manifestoRef.current, { opacity: 1, y: '100vh' });
      gsap.set(aboutGhostRef.current, { opacity: 0, x: () => window.innerWidth * 0.25 });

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
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=960%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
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
    }, sectionRef);

    return () => {
      gsap.ticker.remove(tickMotion);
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
        <div className="w-full overflow-hidden bg-white py-1.5 sm:py-2">
          <div ref={quote1TrackRef} className="flex w-max will-change-transform">
            <span
              className="text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] uppercase whitespace-nowrap text-[#090909] leading-none pr-4"
              style={INSTRUMENT_BOLD_STYLE}
            >
              {QUOTE_LINE_1}
              {QUOTE_LINE_1}
            </span>
            <span
              className="text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] uppercase whitespace-nowrap text-[#090909] leading-none pr-4"
              style={INSTRUMENT_BOLD_STYLE}
            >
              {QUOTE_LINE_1}
              {QUOTE_LINE_1}
            </span>
          </div>
        </div>

        <div className="w-full overflow-hidden bg-[#090909] py-1.5 sm:py-2">
          <div ref={quote2TrackRef} className="flex w-max will-change-transform">
            <span
              className="text-[9.5vw] sm:text-[7vw] lg:text-[5.6vw] uppercase whitespace-nowrap text-white leading-none pr-4"
              style={SPACE_GROTESK_STYLE}
            >
              {QUOTE_LINE_2}
              {QUOTE_LINE_2}
            </span>
            <span
              className="text-[9.5vw] sm:text-[7vw] lg:text-[5.6vw] uppercase whitespace-nowrap text-white leading-none pr-4"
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
    </section>
  );
}
