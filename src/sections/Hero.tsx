import Navigation from '@/components/navigation/Navigation';
import FlowingGrainCanvas from '@/components/ui/FlowingGrainCanvas';
import KineticHeadline from '@/components/ui/KineticHeadline';

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100dvh] w-full bg-background text-foreground flex flex-col justify-between overflow-hidden">
      {/* Dynamic Procedural Background Canvas */}
      <FlowingGrainCanvas />

      {/* Top Navigation */}
      <Navigation />

      {/* Hero Editorial Centerpiece */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 sm:px-10 md:px-14 pb-16 md:pb-24 pt-32 max-w-7xl">
        {/* Editorial Eyebrow Tag */}
        <div className="flex items-center gap-3 mb-6 md:mb-8 text-xs font-mono tracking-[0.25em] text-muted uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
          <span>Multidisciplinary Design &amp; Creative Code</span>
        </div>

        {/* Massive Kinetic Headline */}
        <div className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.75rem] xl:text-[6.75rem] font-light tracking-tight mb-8 md:mb-12">
          <KineticHeadline />
        </div>

        {/* Supporting Editorial Statement */}
        <div className="max-w-xl">
          <p className="text-base sm:text-lg md:text-xl font-light text-muted leading-relaxed font-sans">
            I build brands, digital experiences and visual worlds.
          </p>
        </div>
      </div>

      {/* Bottom Editorial Meta Bar */}
      <div className="relative z-10 px-6 sm:px-10 md:px-14 pb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-muted border-t border-border/40 pt-6">
        <div className="flex items-center gap-3">
          <span className="text-accent">●</span>
          <span>AVAILABLE FOR SELECT COMMISSIONS 2026</span>
        </div>
        <div className="flex items-center gap-6">
          <span>NEW DELHI / GLOBAL</span>
          <span className="text-border">|</span>
          <span className="text-white/80">FOLIO 26</span>
        </div>
      </div>
    </section>
  );
}
