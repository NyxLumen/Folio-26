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
    <nav className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 md:px-14 py-6 md:py-8 flex items-center justify-between">
      {/* Brand Identity */}
      <a
        href="#"
        className="font-moara text-sm sm:text-base tracking-[0.2em] text-white hover:text-accent transition-colors duration-200 select-none group"
      >
        <span>ADITYA SHARMA</span>
        <sup className="text-[9px] font-sans ml-1 text-muted group-hover:text-accent transition-colors">®</sup>
      </a>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-10">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-xs uppercase tracking-[0.25em] text-muted hover:text-white transition-colors duration-200 font-mono relative py-1"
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
        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-background/95 backdrop-blur-md z-50 p-8 flex flex-col justify-between border-t border-border">
          <div className="flex flex-col space-y-6 pt-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-moara tracking-[0.2em] uppercase text-white hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="text-xs font-mono text-muted border-t border-border pt-6">
            <p>ADITYA SHARMA®</p>
            <p className="mt-1">FOLIO 26 — All Rights Reserved</p>
          </div>
        </div>
      )}
    </nav>
  );
}
