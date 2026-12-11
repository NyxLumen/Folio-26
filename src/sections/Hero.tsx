import { useRef, useCallback } from 'react';
import Navigation from '@/components/navigation/Navigation';
import KineticHeadline from '@/components/ui/KineticHeadline';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';
import { gsap } from '@/lib/gsap';

interface HeroProps {
  loaderComplete?: boolean;
  hideNav?: boolean;
}

export default function Hero({ loaderComplete, hideNav = false }: HeroProps) {
  const navRef = useRef<HTMLDivElement>(null);

  const handleTimelineReady = useCallback((tl: gsap.core.Timeline) => {
    if (navRef.current) {
      gsap.set(navRef.current, { opacity: 0, y: -10 });
    }

    // Navigation enters subtly as the queen rises and outline settles
    if (navRef.current) {
      tl.to(
        navRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        0.9
      );
    }
  }, []);

  return (
    <section id="hero" className="relative min-h-screen min-h-[100dvh] w-full bg-transparent text-foreground flex flex-col justify-between overflow-visible">
      {/* Topographic contour lines WebGL shader background */}
      <TopographicShaderBackground />

      {/* Top Signature Navigation in Holiday typeface */}
      {!hideNav && (
        <div ref={navRef} className="fixed top-0 left-0 right-0 z-40">
          <Navigation />
        </div>
      )}

      {/* Massive Dominant Editorial Centerpiece — Centered in Viewport with Asymmetric Off-Center Lines */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 pt-16 sm:pt-20 md:pt-22 [@media(max-height:540px)]:pt-14 pb-4 sm:pb-6 w-full max-w-[100vw]">
        {/* Dominant Headline with Integrated Queen × Typographic Masking */}
        <div className="relative text-[min(17.5vw,10.2svh)] sm:text-[min(15.5vw,10.8svh)] md:text-[min(14.5vw,11.8svh)] lg:text-[14.5vw] xl:text-[210px] 2xl:text-[225px] min-[1750px]:text-[240px] font-normal tracking-normal w-full">
          <KineticHeadline
            onTimelineReady={handleTimelineReady}
            loaderComplete={loaderComplete}
          />
        </div>
      </div>
    </section>
  );
}
