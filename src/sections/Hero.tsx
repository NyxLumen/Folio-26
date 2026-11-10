import Navigation from '@/components/navigation/Navigation';
import KineticHeadline from '@/components/ui/KineticHeadline';

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100dvh] w-full bg-background text-foreground flex flex-col justify-between overflow-hidden">
      {/* Top Signature Navigation in Holiday typeface */}
      <Navigation />

      {/* Massive Dominant Editorial Centerpiece — Centered in Viewport with Asymmetric Off-Center Lines */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 pt-16 sm:pt-20 md:pt-22 pb-4 sm:pb-6 w-full max-w-[100vw]">
        {/* Dominant Headline with Integrated Central Queen matching both lines combined */}
        <div className="relative text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[16vw] xl:text-[235px] 2xl:text-[250px] font-normal tracking-tight w-full">
          <KineticHeadline />

          {/* Central Red Chess Queen — Precisely sized so the visible piece matches both lines combined */}
          <div
            className="absolute inset-0 pointer-events-none select-none z-20 flex items-center justify-center overflow-visible"
            aria-hidden="true"
          >
            <img
              src="/queen.png"
              alt=""
              style={{
                height: '2.91em',
                width: 'auto',
                maxHeight: 'none',
                maxWidth: 'none',
              }}
              className="object-contain select-none pointer-events-none"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        {/* Supporting Editorial Statement centered with generous negative space */}
        <div className="max-w-xl mx-auto text-center mt-3 sm:mt-4 md:mt-5">
          <p className="text-xs sm:text-sm md:text-base font-light text-muted/80 leading-relaxed font-sans">
            I build brands, digital experiences and visual worlds.
          </p>
        </div>
      </div>
    </section>
  );
}
