import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useSharedQueen } from '@/context/SharedQueenContext';

export default function CreativeInterlude() {
  const { queenRefs } = useSharedQueen();
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);

  // Center ambient glow spotlight behind the shared Queen
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Dual flinging quotes behind the Queen (Lando-style zoom-out reveal)
  const quote1Ref = useRef<HTMLDivElement>(null);
  const quote2Ref = useRef<HTMLDivElement>(null);

  // 4 Visual Poetry Statements
  const stmt1Ref = useRef<HTMLDivElement>(null);
  const stmt2Ref = useRef<HTMLDivElement>(null);
  const stmt3Ref = useRef<HTMLDivElement>(null);
  const stmt4Ref = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroSection = document.getElementById('hero');
    const heroTopoBg = document.getElementById('hero-topo-bg');
    const mainContent = document.getElementById('main-content');

    const getTransitionMetrics = () => {
      const container = queenRefs.current.container;
      const img = queenRefs.current.img;

      let startDeltaY = 0;
      if (container) {
        const rect = container.getBoundingClientRect();
        const heroCenterY = rect.top + window.scrollY + rect.height / 2;
        const viewportCenterY = window.innerHeight / 2;
        startDeltaY = heroCenterY - viewportCenterY;
      }

      let heroQueenHeight = 900;
      if (img) {
        heroQueenHeight = img.getBoundingClientRect().height || 900;
      }

      const targetHeight = Math.min(
        window.innerHeight * 0.48,
        420,
        window.innerWidth * 0.55
      );

      const targetScale = targetHeight / (heroQueenHeight || 1);

      return { startDeltaY, targetScale };
    };

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            spotlightRef.current,
            stmt1Ref.current,
            stmt2Ref.current,
            stmt3Ref.current,
            stmt4Ref.current,
          ],
          {
            opacity: 1,
            scale: 1,
            y: 0,
          }
        );
        if (scrollPromptRef.current) {
          gsap.set(scrollPromptRef.current, { opacity: 0 });
        }
        return;
      }

      // Initial pre-animation states for Interlude elements
      gsap.set(spotlightRef.current, { opacity: 0 });
      gsap.set(quote1Ref.current, { opacity: 0, xPercent: -32 });
      gsap.set(quote2Ref.current, { opacity: 0, xPercent: 32 });
      gsap.set([stmt1Ref.current, stmt2Ref.current, stmt3Ref.current, stmt4Ref.current], {
        opacity: 0,
        y: 24,
      });
      if (scrollPromptRef.current) {
        gsap.set(scrollPromptRef.current, { opacity: 0 });
      }

      // =========================================================================
      // SHARED TRANSITION 1: Hero Exit -> Interlude Arrival Scrub
      // Zooms out Hero typography & topo shader, shifts background to deep
      // crimson-noir, and flings 2 oversized quotes behind the centered Queen.
      // =========================================================================
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSection || sectionRef.current,
          start: 'top top',
          endTrigger: sectionRef.current,
          end: 'top top',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // Zoom out & fade Hero solid headline & masked typography
      if (queenRefs.current.solidLayer && queenRefs.current.maskContainer) {
        exitTl.to(
          [queenRefs.current.solidLayer, queenRefs.current.maskContainer],
          {
            scale: 0.84,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
          },
          0
        );
      }

      // Zoom out & fade Hero topographic shader background
      if (heroTopoBg) {
        exitTl.to(
          heroTopoBg,
          {
            scale: 0.92,
            opacity: 0,
            duration: 0.85,
            ease: 'power2.out',
          },
          0
        );
      }

      // Smoothly shift background color from obsidian (#090909) -> deep crimson-noir (#1B0308)
      if (mainContent) {
        exitTl.fromTo(
          mainContent,
          { backgroundColor: '#090909' },
          {
            backgroundColor: '#1B0308',
            duration: 0.9,
            ease: 'none',
          },
          0.1
        );
      }

      // Fling Quote 1 (Left -> Right) & Quote 2 (Right -> Left) behind Queen
      if (quote1Ref.current) {
        exitTl.fromTo(
          quote1Ref.current,
          { xPercent: -32, opacity: 0 },
          {
            xPercent: 2,
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
          },
          0.15
        );
      }
      if (quote2Ref.current) {
        exitTl.fromTo(
          quote2Ref.current,
          { xPercent: 32, opacity: 0 },
          {
            xPercent: -2,
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
          },
          0.15
        );
      }

      // Smoothly suspend organic idle floating and cursor parallax
      const idleWeightProxy = { val: 1 };
      exitTl.to(
        idleWeightProxy,
        {
          val: 0,
          duration: 0.45,
          ease: 'power1.out',
          onUpdate: () => {
            queenRefs.current.setIdleWeight(idleWeightProxy.val);
          },
        },
        0
      );

      // Smoothly animate outer positioning wrapper to viewport center & target scale
      if (queenRefs.current.wrapper) {
        exitTl.fromTo(
          queenRefs.current.wrapper,
          {
            y: () => getTransitionMetrics().startDeltaY,
            scale: 1.0,
            opacity: 1,
          },
          {
            y: 0,
            scale: () => getTransitionMetrics().targetScale,
            opacity: 1,
            duration: 1.0,
            ease: 'power2.inOut',
          },
          0
        );
      }

      // Fade in spotlight as queen arrives at center
      if (spotlightRef.current) {
        exitTl.fromTo(
          spotlightRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
          },
          0.2
        );
      }

      // Reveal scroll prompt subtly
      if (scrollPromptRef.current) {
        exitTl.to(
          scrollPromptRef.current,
          {
            opacity: 0.85,
            duration: 0.5,
          },
          0.5
        );
      }

      // =========================================================================
      // SHARED TRANSITION 2: Pinned CreativeInterlude Timeline
      // Stage A (Stationary settle), Stage B (Visual Poetry), Stage C (Exit to About)
      // Note: exitTl maintains queen wrapper stationary at center (y: 0, scale: targetScale).
      // pinnedTl sequences the 4 poetry statements and handles the Stage C fade out.
      // =========================================================================
      const pinnedTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=260%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Fade out scroll prompt as soon as user begins scrolling pinned timeline
      if (scrollPromptRef.current) {
        pinnedTl.to(
          scrollPromptRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: 'power1.out',
          },
          0.1
        );
      }

      // Continue flinging the 2 background quotes across behind the Queen & clear before Stage B
      if (quote1Ref.current) {
        pinnedTl.to(
          quote1Ref.current,
          {
            xPercent: 34,
            opacity: 0,
            duration: 1.05,
            ease: 'power2.in',
          },
          0.05
        );
      }
      if (quote2Ref.current) {
        pinnedTl.to(
          quote2Ref.current,
          {
            xPercent: -34,
            opacity: 0,
            duration: 1.05,
            ease: 'power2.in',
          },
          0.05
        );
      }

      // -----------------------------------------------------------------------
      // STAGE B — Visual Poetry: 4 Sequential Statements around Stationary Queen
      // -----------------------------------------------------------------------
      // Statement 1: "IT STARTS WITH A QUESTION." (Top-Left)
      pinnedTl.to(
        stmt1Ref.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        1.2
      );

      // Statement 2: "THEN COMES THE EXPERIMENT." (Bottom-Right)
      pinnedTl.to(
        stmt2Ref.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        2.2
      );

      // Statement 3: "IDEAS TAKE FORM." (Top-Right)
      pinnedTl.to(
        stmt3Ref.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        3.2
      );

      // Statement 4: "THERE IS ALWAYS MORE TO MAKE." (Bottom-Left)
      pinnedTl.to(
        stmt4Ref.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        4.2
      );

      // -----------------------------------------------------------------------
      // STAGE C — Transition to About (7.00 -> 8.00)
      // Holding beat: 5.00 -> 7.00 (All 4 statements settled together around queen)
      // Fade out typography, spotlight, and shared queen to black
      // -----------------------------------------------------------------------
      pinnedTl.to(
        [stmt1Ref.current, stmt2Ref.current, stmt3Ref.current, stmt4Ref.current],
        {
          opacity: 0,
          y: -18,
          duration: 1.0,
          ease: 'power2.in',
        },
        7.0
      );

      if (spotlightRef.current) {
        pinnedTl.to(
          spotlightRef.current,
          {
            opacity: 0,
            duration: 1.0,
            ease: 'power2.in',
          },
          7.0
        );
      }

      if (queenRefs.current.wrapper) {
        pinnedTl.to(
          queenRefs.current.wrapper,
          {
            opacity: 0,
            duration: 1.0,
            ease: 'power2.in',
          },
          7.0
        );
      }

      if (mainContent) {
        pinnedTl.to(
          mainContent,
          {
            backgroundColor: '#090909',
            duration: 1.0,
            ease: 'none',
          },
          7.0
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === sectionRef.current || st.vars.trigger === heroSection) {
          st.kill();
        }
      });
    };
  }, [queenRefs]);

  useEffect(() => {
    if (typeof window !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="creative-interlude"
      className="relative w-full bg-transparent text-foreground overflow-hidden select-none"
      aria-label="Creative Interlude: Visual Poetry"
    >
      <div
        ref={pinWrapperRef}
        className="relative w-full h-screen h-[100dvh] flex items-center justify-center overflow-hidden px-5 sm:px-10 md:px-14 lg:px-16"
      >
        {/* ===================================================================== */}
        {/* 1. Subtle Radial Spotlight behind Queen (z-10)                        */}
        {/* ===================================================================== */}
        <div
          ref={spotlightRef}
          className="absolute inset-0 pointer-events-none flex items-center justify-center will-change-transform z-10"
          aria-hidden="true"
        >
          {/* Deep Crimson Ambient Glow */}
          <div
            className="w-[320px] sm:w-[420px] md:w-[540px] lg:w-[640px] aspect-square rounded-full opacity-60"
            style={{
              background:
                'radial-gradient(circle 50% at 50% 50%, rgba(240, 0, 56, 0.16) 0%, rgba(228, 8, 4, 0.05) 45%, rgba(9, 9, 9, 0) 75%)',
              filter: 'blur(32px)',
            }}
          />
          {/* Minimal Editorial Concentric Orbit Ring */}
          <div className="absolute w-[260px] sm:w-[340px] md:w-[440px] aspect-square rounded-full border border-white/[0.03] pointer-events-none" />
        </div>

        {/* ===================================================================== */}
        {/* 1b. Dual Flinging Quotes Behind Queen (z-10)                          */}
        {/* ===================================================================== */}
        <div
          className="absolute inset-0 pointer-events-none flex flex-col justify-center gap-6 sm:gap-10 z-10 overflow-hidden"
          aria-hidden="true"
        >
          {/* Quote 1: Upper band flinging Left -> Right */}
          <div
            ref={quote1Ref}
            className="w-full flex justify-center will-change-transform"
          >
            <span className="font-humane font-medium text-[14vw] sm:text-[11.5vw] lg:text-[9.5vw] leading-[0.85] tracking-tight uppercase whitespace-nowrap text-white/[0.13]">
              FORM FOLLOWS <span className="text-[#F00038]/40">FEELING</span>
            </span>
          </div>

          {/* Quote 2: Lower band flinging Right -> Left */}
          <div
            ref={quote2Ref}
            className="w-full flex justify-center will-change-transform"
          >
            <span
              className="font-humane font-medium text-[14vw] sm:text-[11.5vw] lg:text-[9.5vw] leading-[0.85] tracking-tight uppercase whitespace-nowrap"
              style={{
                color: 'transparent',
                WebkitTextStroke: 'clamp(1px, 0.1vw, 1.5px) rgba(255, 255, 255, 0.2)',
              }}
            >
              CRAFTED IN MOTION
            </span>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* Note: The single shared Queen resides at z-20 (from KineticHeadline) */}
        {/* No duplicate image is rendered here.                                  */}
        {/* ===================================================================== */}

        {/* ===================================================================== */}
        {/* 2. Visual Poetry Typography — Arranged in 4 Quadrants around Queen    */}
        {/* ===================================================================== */}

        {/* --- STATEMENT 1: TOP-LEFT QUADRANT --- */}
        <div
          ref={stmt1Ref}
          className="absolute top-24 sm:top-28 md:top-32 left-5 sm:left-10 md:left-14 lg:left-20 z-30 max-w-[260px] sm:max-w-[340px] md:max-w-[400px] pointer-events-none will-change-transform"
        >
          <div className="flex items-center gap-2 mb-2 sm:mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F00038]" />
            <span className="font-geist-mono text-[9px] sm:text-[10.5px] uppercase tracking-[0.24em] text-muted">
              01 // INQUIRY
            </span>
          </div>
          <h3 className="font-nohemi text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-light tracking-tight text-white uppercase leading-[1.08]">
            IT STARTS <br />
            WITH A <span className="font-normal text-white">QUESTION<span className="text-[#F00038]">.</span></span>
          </h3>
          <p className="font-geist-mono text-[8px] sm:text-[9px] text-muted/65 uppercase tracking-widest mt-2 hidden sm:block">
            COGNITIVE PREMISE &bull; THE SPARK
          </p>
        </div>

        {/* --- STATEMENT 2: BOTTOM-RIGHT QUADRANT --- */}
        <div
          ref={stmt2Ref}
          className="absolute bottom-20 sm:bottom-24 md:bottom-28 right-5 sm:right-10 md:right-14 lg:right-20 z-30 max-w-[270px] sm:max-w-[360px] md:max-w-[420px] text-right pointer-events-none will-change-transform"
        >
          <div className="flex items-center justify-end gap-2 mb-2 sm:mb-2.5">
            <span className="font-geist-mono text-[9px] sm:text-[10.5px] uppercase tracking-[0.24em] text-muted">
              02 // METHODOLOGY
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F00038]" />
          </div>
          <h3 className="font-nohemi text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-light tracking-tight text-white uppercase leading-[1.08]">
            THEN COMES <br />
            THE <span className="font-normal text-white">EXPERIMENT<span className="text-[#F00038]">.</span></span>
          </h3>
          <p className="font-geist-mono text-[8px] sm:text-[9px] text-muted/65 uppercase tracking-widest mt-2 hidden sm:block">
            ITERATION &bull; CODE &times; INTUITION
          </p>
        </div>

        {/* --- STATEMENT 3: TOP-RIGHT QUADRANT --- */}
        <div
          ref={stmt3Ref}
          className="absolute top-28 sm:top-32 md:top-36 right-5 sm:right-10 md:right-14 lg:right-20 z-30 max-w-[240px] sm:max-w-[320px] md:max-w-[380px] text-right sm:text-left pointer-events-none will-change-transform"
        >
          <div className="flex items-center sm:justify-start justify-end gap-2 mb-2 sm:mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F00038] sm:order-first order-last" />
            <span className="font-geist-mono text-[9px] sm:text-[10.5px] uppercase tracking-[0.24em] text-muted">
              03 // SYNTHESIS
            </span>
          </div>
          <h3 className="font-nohemi text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-normal tracking-tight text-white uppercase leading-[1.08]">
            IDEAS <br />
            TAKE <span className="text-white border-b border-[#F00038]/70 pb-0.5">FORM<span className="text-[#F00038]">.</span></span>
          </h3>
          <p className="font-geist-mono text-[8px] sm:text-[9px] text-muted/65 uppercase tracking-widest mt-2 hidden sm:block">
            MATERIALIZATION &bull; STRUCTURE &amp; MEANING
          </p>
        </div>

        {/* --- STATEMENT 4: BOTTOM-LEFT QUADRANT --- */}
        <div
          ref={stmt4Ref}
          className="absolute bottom-20 sm:bottom-24 md:bottom-28 left-5 sm:left-10 md:left-14 lg:left-20 z-30 max-w-[280px] sm:max-w-[380px] md:max-w-[440px] pointer-events-none will-change-transform"
        >
          <div className="flex items-center gap-2 mb-2 sm:mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F00038]" />
            <span className="font-geist-mono text-[9px] sm:text-[10.5px] uppercase tracking-[0.24em] text-muted">
              04 // CONTINUUM
            </span>
          </div>
          <h3 className="font-nohemi text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-light tracking-tight text-white uppercase leading-[1.08]">
            THERE IS <br />
            ALWAYS MORE <br />
            <span className="font-normal text-white">TO MAKE<span className="text-[#F00038]">.</span></span>
          </h3>
          <p className="font-geist-mono text-[8px] sm:text-[9px] text-muted/65 uppercase tracking-widest mt-2 hidden sm:block">
            PERPETUAL CRAFT &bull; BEYOND THE ARTIFACT
          </p>
        </div>

        {/* ===================================================================== */}
        {/* 3. Fine Editorial Corner Metadata & Scroll Indicator                  */}
        {/* ===================================================================== */}
        <div className="absolute bottom-8 left-6 sm:left-10 md:left-14 z-30 hidden lg:flex items-center gap-3 pointer-events-none">
          <span className="font-geist-mono text-[8.5px] uppercase tracking-[0.28em] text-muted/40">
            [ INTERLUDE &bull; VISUAL POETRY ]
          </span>
        </div>

        <div
          ref={scrollPromptRef}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 pointer-events-none transition-opacity"
        >
          <span className="font-geist-mono text-[8px] uppercase tracking-[0.3em] text-muted/60">
            SCROLL TO EXPLORE
          </span>
          <div className="w-px h-3.5 bg-gradient-to-b from-[#F00038] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
