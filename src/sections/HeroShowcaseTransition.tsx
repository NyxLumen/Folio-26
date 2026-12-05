import { useEffect, useRef } from 'react';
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

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 640;
    const heroTopoBg = document.getElementById('hero-topo-bg');
    const heroSolidWrap = document.getElementById('hero-solid-wrap');

    // Continuous auto-scrolling marquee state + scroll velocity boost
    let pos1 = -50; // Moves -50% -> 0% (Left -> Right)
    let pos2 = 0;   // Moves 0% -> -50% (Right -> Left)
    let scrollBoost = 0;

    const tickMarquee = (_time: number, deltaMs: number) => {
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
    };

    if (!prefersReducedMotion) {
      gsap.ticker.add(tickMarquee);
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

      wipeBlockRefs.current.forEach((block) => {
        if (block) gsap.set(block, { scaleX: 0, transformOrigin: 'left center' });
      });
      manifestoTextRefs.current.forEach((txt) => {
        if (txt) gsap.set(txt, { opacity: 0 });
      });

      // =========================================================================
      // UNIFIED PINNED TIMELINE
      // 0.0 -> 1.3: Card Stage — Hero topo & text shrink to 0.34 card; Queen
      //             shrinks directly (1 -> 0.84) at native DPR & tilts right;
      //             bold red topography & dual marquees appear behind card
      // 1.3 -> 2.4: Hold Card Stage while marquees glide behind
      // 2.4 -> 3.3: Card Stage + marquees scroll UP off-screen (no fade out);
      //             Manifesto rises up from below
      // 3.3 -> 5.4: Obsidian wipe bars reveal giant editorial Manifesto
      // =========================================================================
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=380%',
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
          },
        },
      });

      // Reveal bold red topography backdrop as soon as scroll starts (zero bleed at scrollY=0)
      masterTl.to(
        transitionBgRef.current,
        {
          opacity: 1,
          duration: 0.25,
          ease: 'none',
        },
        0
      );

      // Shrink Hero background (#hero-topo-bg) & solid text directly without scaling
      // the 3D Queen's parent container (prevents Chrome WebGL bitmap blur)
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

      // Fade out outlined mask text on Queen once scrolling starts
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

      // Morph 3D Queen directly (1 -> 0.84), tilt right, and shift to crisp white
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

      // Reveal the 2 autonomous marquee lines behind the shrunk Hero card
      masterTl.to(
        marqueeGroupRef.current,
        {
          opacity: 1,
          duration: 0.55,
          ease: 'power1.out',
        },
        0.25
      );

      // 2. Card Stage scrolls UP off the top while Manifesto follows with generous spacing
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

      // 3. Obsidian Wipe Bars animate WITH the upward scroll so Manifesto reveals seamlessly on arrival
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

      // Hold final Manifesto cleanly
      masterTl.to({}, { duration: 0.7 }, 3.85);
    }, sectionRef);

    return () => {
      gsap.ticker.remove(tickMarquee);
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === sectionRef.current) {
          st.kill();
        }
      });
    };
  }, [queenRefs]);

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
        {/* Row 1: Left -> Right — Black Instrument Serif Bold on White highlight bar */}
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

        {/* Row 2: Right -> Left — White Space Grotesk on Black highlight bar */}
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
      {/* 2. Hero & Card Stage (z-20): Unscaled container keeps 3D Queen sharp  */}
      {/* ===================================================================== */}
      <div
        ref={heroCardRef}
        className="absolute inset-0 z-20 w-full h-full overflow-visible will-change-transform"
      >
        <Hero loaderComplete={loaderComplete} hideNav />
      </div>

      {/* ===================================================================== */}
      {/* 3. Manifesto Stage (z-30): Giant Viewport-Filling Editorial Statement */}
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

              {/* Obsidian wipe block */}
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
    </section>
  );
}
