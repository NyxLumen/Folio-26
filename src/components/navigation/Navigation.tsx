import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overLightBg, setOverLightBg] = useState(false);

  useEffect(() => {
    const handleLightToggle = (e: Event) => {
      const detail = (e as CustomEvent<{ light: boolean }>).detail;
      if (detail) setOverLightBg(detail.light);
    };
    window.addEventListener('nav-light-bg', handleLightToggle);
    return () => window.removeEventListener('nav-light-bg', handleLightToggle);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.dispatchEvent(new CustomEvent('folio-navigate', { detail: { target: href } }));
  };

  const linkClass = overLightBg
    ? 'text-[#090909]/85 hover:text-[#090909]'
    : 'text-white/90 hover:text-white';

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 md:px-14 lg:px-16 py-5 md:py-6 flex items-center justify-between">
      {/* Brand Identity in Lastoria signature typography — ultra-refined subtle wordmark */}
      <a
        href="#hero"
        onClick={(e) => handleNavClick(e, '#hero')}
        className={`font-lastoria text-[11px] sm:text-[12px] md:text-[13px] hover:text-accent transition-colors duration-200 select-none tracking-wider inline-block opacity-90 hover:opacity-100 ${
          overLightBg ? 'text-[#090909]' : 'text-white'
        }`}
      >
        Aditya Sharma
      </a>

      {/* Desktop Navigation Links in Google Roboto — calibrated editorial micro-typography */}
      <div className="hidden md:flex items-center gap-8 lg:gap-11">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className={`font-geist text-[11.5px] lg:text-[12px] font-light uppercase tracking-[0.14em] transition-colors duration-200 relative py-1 ${linkClass}`}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Mobile Menu Toggle Button */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className={`md:hidden p-2.5 -mr-2.5 focus:outline-none transition-colors ${linkClass}`}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
      >
        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[68px] bg-background/95 backdrop-blur-md z-50 p-8 flex flex-col justify-between border-t border-border">
          <div className="flex flex-col space-y-6 pt-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-geist text-xl font-light tracking-[0.12em] uppercase text-white/90 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="text-[10px] font-mono tracking-widest text-muted/60 border-t border-border pt-6 uppercase">
            <span className="font-lastoria text-xs text-white block mb-1 normal-case tracking-normal">Aditya Sharma</span>
            <span>FOLIO 26</span>
          </div>
        </div>
      )}
    </nav>
  );
}
