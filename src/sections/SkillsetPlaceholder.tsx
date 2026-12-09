export default function SkillsetPlaceholder() {
  return (
    <section
      id="skillset"
      className="relative z-30 min-h-[100svh] min-h-screen w-full bg-background text-foreground border-t border-border flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 overflow-hidden select-none"
      aria-label="Skillset section placeholder"
    >
      {/* Editorial Section Index */}
      <div className="flex items-center gap-2.5">
        <span className="font-geist-mono text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-white/80">
          <span className="text-[#F00038] font-bold">06</span>
          <span className="text-muted/50 mx-2">/</span>
          <span>SKILLSET</span>
        </span>
      </div>

      {/* Dominant Typographic Section Title */}
      <div className="my-auto py-8 sm:py-12 max-w-full">
        <h2 className="font-harmond font-semibold text-white uppercase tracking-tight text-[clamp(3.5rem,11vw,10.5rem)] leading-[0.92] break-words">
          SKILLSET
        </h2>
      </div>

      {/* Development Status Marker */}
      <div className="flex justify-end items-end w-full">
        <span className="font-geist-mono text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.25em] text-muted/50">
          SECTION UNDER CONSTRUCTION
        </span>
      </div>
    </section>
  );
}
