export default function AboutPlaceholder() {
  return (
    <section
      id="about"
      className="relative min-h-[70vh] w-full bg-background text-foreground border-t border-border px-6 sm:px-12 md:px-16 lg:px-24 py-24 sm:py-32 flex flex-col justify-center"
      aria-label="About section placeholder"
    >
      <div className="max-w-4xl mx-auto w-full">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="font-citadel text-xs uppercase tracking-[0.25em] text-muted">
            02 // ABOUT
          </span>
          <span className="text-[10px] font-mono tracking-wider text-muted/60 border border-border px-2 py-0.5 rounded">
            PLACEHOLDER
          </span>
        </div>

        {/* Section Headline Placeholder */}
        <h2 className="font-moara text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white uppercase leading-[1.12]">
          Bespoke design, digital craft, and creative development.
        </h2>

        {/* Editorial Subtext */}
        <p className="font-roboto text-sm sm:text-base text-muted max-w-xl mt-6 leading-relaxed">
          Upcoming section for biography, design philosophy, technical capabilities, and selected client collaborations.
        </p>

        {/* Status indicator */}
        <div className="mt-12 pt-8 border-t border-border-subtle flex items-center justify-between text-xs font-mono text-muted/50 uppercase tracking-widest">
          <span>FOLIO 26 &bull; SECTION 02</span>
          <span>STAGE: NEXT PHASE</span>
        </div>
      </div>
    </section>
  );
}
