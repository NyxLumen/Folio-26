import Navigation from '@/components/navigation/Navigation';
import FlowingFluidCanvas from '@/components/ui/FlowingFluidCanvas';
import KineticHeadline from '@/components/ui/KineticHeadline';

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100dvh] w-full bg-background text-foreground flex flex-col justify-between overflow-hidden">
      {/* Monochromatic Fluid Pigment Flow Shader */}
      <FlowingFluidCanvas />

      {/* Top Signature Navigation in Holiday typeface */}
      <Navigation />

      {/* Massive Dominant Editorial Centerpiece */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 sm:px-12 md:px-16 pb-16 md:pb-24 pt-28 max-w-[96vw]">
        {/* Dominant Headline scaling dramatically across the viewport */}
        <div className="text-[13vw] sm:text-[12vw] md:text-[10.5vw] lg:text-[9.8vw] xl:text-[9.5vw] font-light tracking-tight w-full">
          <KineticHeadline />
        </div>

        {/* Supporting Editorial Statement with generous negative space */}
        <div className="max-w-xl mt-8 sm:mt-10 md:mt-14">
          <p className="text-base sm:text-lg md:text-xl font-light text-muted/80 leading-relaxed font-sans">
            I build brands, digital experiences and visual worlds.
          </p>
        </div>
      </div>
    </section>
  );
}
