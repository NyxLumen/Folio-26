import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Queen3DCanvas from '@/components/ui/Queen3DCanvas';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';

const CONTACT_EMAIL = 'hello@adityasharma.dev';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: '#contact' },
  { label: 'X (Twitter)', href: '#contact' },
  { label: 'LinkedIn', href: '#contact' },
  { label: 'Dribbble', href: '#contact' },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Fallback if clipboard API restricted
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      data-section="contact"
      aria-label="Contact and Footer"
      className="relative z-30 min-h-screen w-full bg-[#090909] text-white overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24 pt-28 pb-12 flex flex-col justify-between"
    >
      {/* Subtle Dark Topographic Backdrop */}
      <div className="absolute inset-0 z-0 opacity-45 pointer-events-none" aria-hidden="true">
        <TopographicShaderBackground id="contact-topo-bg" variant="dark" />
      </div>

      {/* Crimson Radial Glow Behind Returning 3D Queen */}
      <div
        className="absolute right-[-10%] sm:right-[3%] top-1/2 -translate-y-1/2 w-[360px] sm:w-[480px] lg:w-[580px] aspect-square rounded-full pointer-events-none z-0 opacity-65"
        style={{
          background:
            'radial-gradient(circle 50% at 50% 50%, rgba(194, 14, 45, 0.26) 0%, rgba(194, 14, 45, 0.05) 45%, rgba(9, 9, 9, 0) 75%)',
          filter: 'blur(36px)',
        }}
        aria-hidden="true"
      />

      {/* Return of the Carmine 3D Queen */}
      <div
        className="hidden sm:flex absolute right-[-6%] md:right-[2%] lg:right-[6%] top-1/2 -translate-y-1/2 z-10 pointer-events-none items-center justify-center opacity-90"
        aria-hidden="true"
      >
        <div className="w-[300px] md:w-[380px] lg:w-[440px] aspect-[3/4]">
          <Queen3DCanvas className="w-full h-full" listenToMorph={false} />
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 max-w-[1360px] w-full mx-auto flex-1 flex flex-col justify-between gap-16">
        <div className="my-auto max-w-2xl flex flex-col gap-8">
          <h2
            className="text-[clamp(2.85rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.025em] text-white"
            style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400 }}
          >
            Let&apos;s build something worth remembering.
          </h2>

          <p
            className="text-base sm:text-lg text-white/65 leading-relaxed max-w-[42ch]"
            style={{ fontFamily: "'Roboto', sans-serif" }}
          >
            Available for select freelance projects, design-engineering partnerships, and creative collaborations.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative overflow-hidden border border-white/25 bg-[#121215] px-7 py-4 flex items-center gap-3 cursor-pointer"
              style={{ fontFamily: "'Roboto', sans-serif" }}
            >
              {/* Circular reveal hover expansion (callback to opening CircleReveal) */}
              <span
                className="pointer-events-none absolute left-1/2 top-1/2 w-[220%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C20E2D] scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"
                aria-hidden="true"
              />
              <span className="relative z-10 flex items-center gap-2.5 text-sm font-medium text-white">
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied to clipboard' : `Copy ${CONTACT_EMAIL}`}
              </span>
            </button>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="px-6 py-4 border border-white/15 hover:border-white/50 text-sm text-white/80 hover:text-white transition-colors"
              style={{ fontFamily: "'Roboto', sans-serif" }}
            >
              Open mail app
            </a>
          </div>
        </div>

        {/* Clean Colophon Footer */}
        <div
          className="pt-8 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm"
          style={{ fontFamily: "'Roboto', sans-serif" }}
        >
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/65 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6 text-white/50">
            <span>&copy; 2026 Aditya Sharma</span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-white/75 hover:text-white transition-colors cursor-pointer"
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
