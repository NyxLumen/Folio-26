import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 md:px-16 py-7 md:py-9 flex items-center justify-between">
      {/* Brand Identity in Lastoria signature typography */}
      <a
        href="#"
        className="font-lastoria text-2xl sm:text-3xl md:text-[2.15rem] text-white hover:text-accent transition-colors duration-200 select-none tracking-wide inline-block pt-1"
      >
        Aditya Sharma
      </a>

      {/* Desktop Navigation Links in Google Roboto */}
      <div className="hidden md:flex items-center gap-10 lg:gap-14">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-roboto text-sm lg:text-[15px] font-medium tracking-[0.06em] text-muted hover:text-white transition-colors duration-200 relative py-1"
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Mobile Menu Toggle Button */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-white p-2 -mr-2 focus:outline-none"
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
      >
        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[76px] bg-background/95 backdrop-blur-md z-50 p-8 flex flex-col justify-between border-t border-border">
          <div className="flex flex-col space-y-8 pt-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-roboto text-2xl font-medium tracking-wide text-white hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="text-xs font-mono text-muted/60 border-t border-border pt-6">
            <span className="font-lastoria text-lg text-white block mb-1">Aditya Sharma</span>
            <span>FOLIO 26</span>
          </div>
        </div>
      )}
    </nav>
  );
}
