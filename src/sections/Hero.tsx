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

      {/* Massive Dominant Editorial Centerpiece — Centered in Viewport with Asymmetric Off-Center Lines */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 pt-20 pb-12 w-full max-w-[100vw]">
        {/* Dominant Headline with increased font size across viewport, fitted to prevent word breaks */}
        <div className="text-[8.2vw] sm:text-[8.8vw] md:text-[9.2vw] lg:text-[8.5vw] xl:text-[8.2vw] font-normal tracking-tight w-full">
          <KineticHeadline />
        </div>

        {/* Supporting Editorial Statement centered with generous negative space */}
        <div className="max-w-xl mx-auto text-center mt-8 sm:mt-12 md:mt-16">
          <p className="text-sm sm:text-base md:text-lg font-light text-muted/80 leading-relaxed font-sans">
            I build brands, digital experiences and visual worlds.
          </p>
        </div>
      </div>
    </section>
  );
}
