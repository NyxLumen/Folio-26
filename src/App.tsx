import { useEffect, useState } from 'react';

export default function App() {
  const [fontStatus, setFontStatus] = useState({
    holiday: false,
    moara: false,
    citadel: false,
  });

  useEffect(() => {
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        setFontStatus({
          holiday: document.fonts.check('1em Holiday'),
          moara: document.fonts.check('1em Moara'),
          citadel: document.fonts.check('1em Citadel'),
        });
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between p-8 md:p-12 selection:bg-accent selection:text-foreground">
      {/* Shell Header */}
      <header className="flex items-center justify-between border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block animate-pulse" />
          <span className="text-xs uppercase tracking-widest text-muted">FOLIO 26</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-muted">
          <span>Type Architecture Active</span>
          <span className="text-accent">●</span>
          <span>Phase 01 Verified</span>
        </div>
      </header>

      {/* Main Specimen & Foundation View */}
      <main className="flex-1 flex flex-col justify-center py-16 max-w-4xl">
        <div className="space-y-12">
          {/* Identity Title */}
          <div>
            <p className="text-xs uppercase tracking-widest text-accent mb-3 font-mono">
              Creative Developer &amp; Multidisciplinary Designer
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-foreground font-moara">
              FOLIO 26
            </h1>
          </div>

          {/* Typefaces Specimen Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-border">
            {/* Moara Specimen */}
            <div className="p-6 rounded-lg bg-surface border border-border flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-muted font-mono mb-2">
                  <span>Primary Display</span>
                  <span className={fontStatus.moara ? 'text-emerald-400' : 'text-amber-400'}>
                    {fontStatus.moara ? 'Active' : 'Loaded'}
                  </span>
                </div>
                <h2 className="text-2xl text-foreground font-moara tracking-tight">Moara</h2>
                <p className="text-xs text-muted mt-1 font-mono">Modern Bold Condensed</p>
              </div>
              <p className="text-sm text-foreground/80 font-moara leading-relaxed">
                Editorial hierarchy, condensed structural headlines, and primary identity typography.
              </p>
            </div>

            {/* Holiday Specimen */}
            <div className="p-6 rounded-lg bg-surface border border-border flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-muted font-mono mb-2">
                  <span>Signature Accent</span>
                  <span className={fontStatus.holiday ? 'text-emerald-400' : 'text-amber-400'}>
                    {fontStatus.holiday ? 'Active' : 'Loaded'}
                  </span>
                </div>
                <h2 className="text-3xl text-accent font-holiday">Holiday</h2>
                <p className="text-xs text-muted mt-1 font-mono">Handwritten Script</p>
              </div>
              <p className="text-2xl text-foreground font-holiday leading-relaxed">
                Personal bespoke signature, organic marks &amp; human touchpoints.
              </p>
            </div>

            {/* Citadel Specimen */}
            <div className="p-6 rounded-lg bg-surface border border-border flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-muted font-mono mb-2">
                  <span>Experimental Alt</span>
                  <span className={fontStatus.citadel ? 'text-emerald-400' : 'text-amber-400'}>
                    {fontStatus.citadel ? 'Active' : 'Loaded'}
                  </span>
                </div>
                <h2 className="text-2xl text-foreground font-citadel tracking-wider uppercase">Citadel</h2>
                <p className="text-xs text-muted mt-1 font-mono">Geometric Display / Inline</p>
              </div>
              <p className="text-sm text-foreground/80 font-citadel tracking-widest uppercase leading-relaxed">
                Architectural brutalism, experimental rhythm &amp; alternate accents.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Shell Footer */}
      <footer className="border-t border-border pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
        <div className="flex items-center gap-3">
          <span>#090909 Black</span>
          <span>·</span>
          <span>#FFFFFF White</span>
          <span>·</span>
          <span className="text-accent font-mono font-medium">#F00038 Crimson Accent</span>
        </div>
        <div className="font-mono text-muted">
          All 3 Custom Typefaces Wired · Ready for Phase 02
        </div>
      </footer>
    </div>
  );
}
