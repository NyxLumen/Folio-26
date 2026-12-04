import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import Hero from '@/sections/Hero';
import { useSharedQueen } from '@/context/SharedQueenContext';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';

interface HeroShowcaseTransitionProps {
  loaderComplete?: boolean;
}

const MANIFESTO_LINES = [
  {
    parts: [
      { text: 'REDEFINING', accent: true, serif: true },
      { text: ' CRAFT,', accent: false, serif: false },
    ],
  },
  {
    parts: [
      { text: 'OBSESSED WITH ', accent: false, serif: false },
      { text: 'DETAIL,', accent: true, serif: true },
    ],
  },
  {
    parts: [
      { text: 'BUILDING ', accent: false, serif: false },
      { text: 'DIGITAL', accent: true, serif: true },
      { text: ' WORLDS', accent: false, serif: false },
    ],
  },
  {
    parts: [
      { text: 'THAT MOVE ', accent: false, serif: false },
      { text: 'PEOPLE.', accent: true, serif: true },
    ],
  },
  {
    parts: [
      { text: 'DESIGN & ', accent: false, serif: false },
      { text: 'ENGINEERING', accent: true, serif: true },
    ],
  },
  {
    parts: [
      { text: 'IN PURE ', accent: false, serif: false },
      { text: 'HARMONY.', accent: false, serif: false },
    ],
  },
];

const QUOTE_LINE_1 = 'WE CRAFT IN MOTION • DESIGNED WITH OBSESSION • ';
const QUOTE_LINE_2 = 'EVERY PIXEL INTENTIONAL • BEYOND THE ORDINARY • ';

export default function HeroShowcaseTransition({ loaderComplete }: HeroShowcaseTransitionProps) {
  const { queenRefs } = useSharedQueen();
  const sectionRef = useRef<HTMLElement>(null);

  // Continuous velocity-boosted marquee tracks (z-10, behind the shrinking Hero card)
  const marqueeGroupRef = useRef<HTMLDivElement>(null);
  const quote1TrackRef = useRef<HTMLDivElement>(null);
  const quote2TrackRef = useRef<HTMLDivElement>(null);

  // The ACTUAL Hero container that physically shrinks from 100vw x 100vh -> centered card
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
        gsap.set(manifestoRef.current, { opacity: 1 });
        wipeBlockRefs.current.forEach((el) => el && gsap.set(el, { scaleX: 0 }));
        manifestoTextRefs.current.forEach((el) => el && gsap.set(el, { opacity: 1 }));
        return;
      }

      const cardScale = isMobile ? 0.64 : 0.45;
      // Counter-scale the 3D Queen so it visibly shrinks a touch with scroll (~0.86)
      // while staying nearly 2x larger than the 0.45 card and overflowing top & bottom.
      const queenTargetVisualScale = isMobile ? 0.88 : 0.86;

      // Initial states
      gsap.set(heroCardRef.current, {
        scale: 1,
      });
      gsap.set(marqueeGroupRef.current, { opacity: 0 });
      gsap.set(manifestoRef.current, { opacity: 0 });

      wipeBlockRefs.current.forEach((block) => {
        if (block) gsap.set(block, { scaleX: 0, transformOrigin: 'left center' });
      });
      manifestoTextRefs.current.forEach((txt) => {
        if (txt) gsap.set(txt, { opacity: 0 });
      });

      // =========================================================================
      // UNIFIED PINNED TIMELINE
      // 0.0 -> 1.3: Hero shrinks into centered dimmed card; 3D Queen stays
      //             oversized & overflows the card; 2 marquee lines sweep behind
      // 1.3 -> 2.4: Hold & let autonomous marquees glide behind card & Queen
      // 2.4 -> 3.1: Shrunk Hero card, Queen & marquees exit cleanly
      // 3.1 -> 5.4: Blocky crimson wipe reveals the giant editorial manifesto
      // =========================================================================
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=360%',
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

      // 1. Physically shrink Hero card AND monotonically scale Queen in lockstep
      //    (computing wrapper scale = desiredNetScale / currentCardScale prevents
      //     multiplying two linear tweens from creating a mid-transition size hump)
      const shrinkProxy = { t: 0 };
      masterTl.to(
        shrinkProxy,
        {
          t: 1,
          duration: 1.3,
          ease: 'power2.inOut',
          onUpdate: () => {
            const currentCardScale = gsap.utils.interpolate(1, cardScale, shrinkProxy.t);
            const desiredNetScale = gsap.utils.interpolate(1, queenTargetVisualScale, shrinkProxy.t);
            if (heroCardRef.current) {
              gsap.set(heroCardRef.current, { scale: currentCardScale });
            }
            if (queenRefs.current.wrapper) {
              gsap.set(queenRefs.current.wrapper, {
                scale: desiredNetScale / currentCardScale,
              });
            }
          },
        },
        0
      );

      // Dim the shrunk Hero background & solid typography while keeping the Queen vibrant
      if (heroTopoBg) {
        masterTl.fromTo(
          heroTopoBg,
          {
            filter: 'brightness(1) saturate(1)',
            borderColor: 'rgba(255, 255, 255, 0)',
            boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
          },
          {
            filter: 'brightness(0.42) saturate(0.7)',
            borderColor: 'rgba(255, 255, 255, 0.16)',
            boxShadow: '0 32px 96px rgba(0, 0, 0, 0.85)',
            duration: 1.3,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0
        );
      }

      if (queenRefs.current.solidLayer) {
        masterTl.fromTo(
          queenRefs.current.solidLayer,
          { opacity: 1 },
          {
            opacity: 0.35,
            duration: 1.1,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0.1
        );
      }

      // Fade out the outlined mask text on the Queen only once scrolling begins
      // (immediateRender: false preserves KineticHeadline's entrance opacity: 1 at scrollY=0)
      if (queenRefs.current.maskContainer) {
        masterTl.fromTo(
          queenRefs.current.maskContainer,
          { opacity: 1 },
          {
            opacity: 0,
            duration: 0.4,
            ease: 'power1.out',
            immediateRender: false,
          },
          0.02
        );
      }

      // Reveal the 2 auto-moving marquee quotes behind the shrinking Hero card
      masterTl.to(
        marqueeGroupRef.current,
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power1.out',
        },
        0.25
      );

      // 2. Exit shrunk Hero card, oversized Queen & marquee quotes cleanly (2.4 -> 3.1)
      masterTl.to(
        [heroCardRef.current, marqueeGroupRef.current],
        {
          opacity: 0,
          scale: (i) => (i === 0 ? cardScale * 0.86 : 0.92),
          duration: 0.7,
          ease: 'power2.in',
        },
        2.4
      );

      // 3. Blocky Crimson Wipe + Giant Editorial Manifesto (3.1 -> 5.4)
      masterTl.set(manifestoRef.current, { opacity: 1 }, 3.1);

      MANIFESTO_LINES.forEach((_, idx) => {
        const block = wipeBlockRefs.current[idx];
        const txt = manifestoTextRefs.current[idx];
        const startAt = 3.15 + idx * 0.14;

        if (block) {
          masterTl.to(
            block,
            {
              scaleX: 1,
              transformOrigin: 'left center',
              duration: 0.34,
              ease: 'power3.inOut',
            },
            startAt
          );

          if (txt) {
            masterTl.set(txt, { opacity: 1 }, startAt + 0.34);
          }

          masterTl.to(
            block,
            {
              scaleX: 0,
              transformOrigin: 'right center',
              duration: 0.38,
              ease: 'power3.inOut',
            },
            startAt + 0.37
          );
        } else if (txt) {
          masterTl.to(txt, { opacity: 1, duration: 0.3 }, startAt);
        }
      });

      // Hold final manifesto cleanly
      masterTl.to({}, { duration: 0.7 }, 4.7);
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
      className="relative w-full h-screen h-[100dvh] bg-[#120306] text-foreground overflow-hidden select-none"
      aria-label="Hero and Editorial Showcase"
    >
      {/* ===================================================================== */}
      {/* 0. Transition Background (z-0): Deep Crimson-Noir + Topo Contours     */}
      {/* ===================================================================== */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <TopographicShaderBackground id="transition-topo-bg" variant="crimson" />
      </div>

      {/* ===================================================================== */}
      {/* 1. Autonomous Velocity-Boosted Dual Marquee Quotes (z-10)             */}
      {/* Moves continuously on its own; scrolling boosts & decelerates speed   */}
      {/* ===================================================================== */}
      <div
        ref={marqueeGroupRef}
        className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center gap-4 sm:gap-7 overflow-hidden"
        aria-hidden="true"
      >
        {/* Row 1: Left -> Right in Bright Crimson Moara */}
        <div className="w-full overflow-hidden">
          <div ref={quote1TrackRef} className="flex w-max will-change-transform">
            <span className="font-moara text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] font-normal uppercase tracking-tight whitespace-nowrap text-[#FF1E42] leading-none pr-4">
              {QUOTE_LINE_1}
              {QUOTE_LINE_1}
            </span>
            <span className="font-moara text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] font-normal uppercase tracking-tight whitespace-nowrap text-[#FF1E42] leading-none pr-4">
              {QUOTE_LINE_1}
              {QUOTE_LINE_1}
            </span>
          </div>
        </div>

        {/* Row 2: Right -> Left in White Bebas Neue */}
        <div className="w-full overflow-hidden">
          <div ref={quote2TrackRef} className="flex w-max will-change-transform">
            <span className="font-bebas text-[11vw] sm:text-[8.2vw] lg:text-[6.8vw] uppercase tracking-wide whitespace-nowrap text-white leading-none pr-4">
              {QUOTE_LINE_2}
              {QUOTE_LINE_2}
            </span>
            <span className="font-bebas text-[11vw] sm:text-[8.2vw] lg:text-[6.8vw] uppercase tracking-wide whitespace-nowrap text-white leading-none pr-4">
              {QUOTE_LINE_2}
              {QUOTE_LINE_2}
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. ACTUAL Hero Container (z-20): overflow-visible so the oversized    */}
      {/*    3D Queen overflows cleanly outside the dimmed shrunk Hero card     */}
      {/* ===================================================================== */}
      <div
        ref={heroCardRef}
        className="absolute inset-0 z-20 w-full h-full overflow-visible origin-center will-change-transform"
      >
        <Hero loaderComplete={loaderComplete} hideNav />
      </div>

      {/* ===================================================================== */}
      {/* 3. Blocky Crimson Wipe + Giant Editorial Manifesto (z-30)             */}
      {/* ===================================================================== */}
      <div
        ref={manifestoRef}
        className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center px-5 sm:px-10 md:px-16"
      >
        <div className="max-w-5xl w-full flex flex-col items-center text-center gap-1 sm:gap-2">
          {MANIFESTO_LINES.map((line, lineIdx) => (
            <div key={lineIdx} className="relative inline-block overflow-hidden py-0.5 px-2">
              <span
                ref={(el) => {
                  manifestoTextRefs.current[lineIdx] = el;
                }}
                className="block text-[9.5vw] sm:text-[7vw] md:text-[5.5vw] lg:text-[68px] xl:text-[78px] leading-[0.95] tracking-tight uppercase"
              >
                {line.parts.map((part, pIdx) => (
                  <span
                    key={pIdx}
                    className={`${part.serif ? 'font-moara font-normal' : 'font-bebas'} ${
                      part.accent ? 'text-[#FF1E42]' : 'text-white'
                    }`}
                  >
                    {part.text}
                  </span>
                ))}
              </span>

              {/* Crimson wipe block */}
              <span
                ref={(el) => {
                  wipeBlockRefs.current[lineIdx] = el;
                }}
                className="absolute inset-0 bg-[#FF1E42] pointer-events-none will-change-transform"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
