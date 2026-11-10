import { useRef, useCallback } from 'react';
import Navigation from '@/components/navigation/Navigation';
import KineticHeadline from '@/components/ui/KineticHeadline';
import { gsap } from '@/lib/gsap';

export default function Hero() {
  const navRef = useRef<HTMLDivElement>(null);
  const supportingRef = useRef<HTMLDivElement>(null);

  const handleTimelineReady = useCallback((tl: gsap.core.Timeline) => {
    if (navRef.current) {
      gsap.set(navRef.current, { opacity: 0, y: -10 });
    }
    if (supportingRef.current) {
      gsap.set(supportingRef.current, { opacity: 0, y: 15 });
    }

    // 1.7s: Supporting editorial copy enters subtly
    if (supportingRef.current) {
      tl.to(
        supportingRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        1.7
      );
    }

    // 1.8s: Navigation enters subtly
    if (navRef.current) {
      tl.to(
        navRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        1.8
      );
    }
  }, []);

  return (
    <section className="relative min-h-screen min-h-[100dvh] w-full bg-background text-foreground flex flex-col justify-between overflow-hidden">
      {/* Top Signature Navigation in Holiday typeface */}
      <div ref={navRef} className="fixed top-0 left-0 right-0 z-40">
        <Navigation />
      </div>

      {/* Massive Dominant Editorial Centerpiece — Centered in Viewport with Asymmetric Off-Center Lines */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 pt-16 sm:pt-20 md:pt-22 pb-4 sm:pb-6 w-full max-w-[100vw]">
        {/* Dominant Headline with Integrated Queen × Typographic Masking */}
        <div className="relative text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[16vw] xl:text-[235px] 2xl:text-[250px] font-normal tracking-tight w-full">
          <KineticHeadline onTimelineReady={handleTimelineReady} />
        </div>

        {/* Supporting Editorial Statement centered with generous negative space */}
        <div ref={supportingRef} className="max-w-xl mx-auto text-center mt-3 sm:mt-4 md:mt-5">
          <p className="text-xs sm:text-sm md:text-base font-light text-muted/80 leading-relaxed font-sans">
            I build brands, digital experiences and visual worlds.
          </p>
        </div>
      </div>
    </section>
  );
}
