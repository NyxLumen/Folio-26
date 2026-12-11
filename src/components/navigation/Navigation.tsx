import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from '@/lib/gsap';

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

  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerDividerRef = useRef<HTMLDivElement>(null);
  const drawerLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const drawerFooterRef = useRef<HTMLDivElement>(null);
  const drawerTlRef = useRef<gsap.core.Timeline | null>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const handleLightToggle = (e: Event) => {
      const detail = (e as CustomEvent<{ light: boolean }>).detail;
      if (detail) setOverLightBg(detail.light);
    };
    window.addEventListener('nav-light-bg', handleLightToggle);
    return () => window.removeEventListener('nav-light-bg', handleLightToggle);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Smooth GSAP enter/exit animation for mobile drawer
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (!mobileMenuOpen) return;
    }

    drawerTlRef.current?.kill();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const links = drawerLinksRef.current.filter(Boolean) as HTMLAnchorElement[];
    const divider = drawerDividerRef.current;
    const footer = drawerFooterRef.current;

    if (prefersReducedMotion) {
      gsap.set(drawer, {
        autoAlpha: mobileMenuOpen ? 1 : 0,
        clipPath: mobileMenuOpen ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
      });
      gsap.set(links, { y: 0, opacity: mobileMenuOpen ? 1 : 0 });
      if (divider) gsap.set(divider, { scaleX: mobileMenuOpen ? 1 : 0, opacity: mobileMenuOpen ? 1 : 0 });
      if (footer) gsap.set(footer, { y: 0, opacity: mobileMenuOpen ? 1 : 0 });
      return;
    }

    if (mobileMenuOpen) {
      gsap.set(drawer, {
        visibility: 'visible',
        pointerEvents: 'auto',
      });

      const tl = gsap.timeline();
      tl.fromTo(
        drawer,
        {
          opacity: 0,
          clipPath: 'inset(0% 0% 100% 0%)',
        },
        {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.45,
          ease: 'expo.out',
        },
        0
      );

      if (divider) {
        tl.fromTo(
          divider,
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: 0.36, ease: 'power3.out' },
          0.1
        );
      }

      if (links.length > 0) {
        tl.fromTo(
          links,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.06,
            ease: 'power3.out',
          },
          0.14
        );
      }

      if (footer) {
        tl.fromTo(
          footer,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out' },
          0.26
        );
      }

      drawerTlRef.current = tl;
    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(drawer, { visibility: 'hidden', pointerEvents: 'none' });
        },
      });

      if (footer) {
        tl.to(footer, { y: 8, opacity: 0, duration: 0.18, ease: 'power2.in' }, 0);
      }

      if (links.length > 0) {
        tl.to(
          links,
          {
            y: -12,
            opacity: 0,
            duration: 0.2,
            stagger: 0.03,
            ease: 'power2.in',
          },
          0
        );
      }

      if (divider) {
        tl.to(divider, { scaleX: 0, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0.04);
      }

      tl.to(
        drawer,
        {
          opacity: 0,
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.32,
          ease: 'expo.in',
        },
        0.06
      );

      drawerTlRef.current = tl;
    }

    return () => {
      drawerTlRef.current?.kill();
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.dispatchEvent(new CustomEvent('folio-navigate', { detail: { target: href } }));
  };

  const useDarkText = overLightBg && !mobileMenuOpen;

  const linkClass = useDarkText
    ? 'text-[#090909]/85 hover:text-[#090909]'
    : 'text-white/90 hover:text-white';

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 md:px-14 lg:px-16 py-5 md:py-6 flex items-center justify-between">
      {/* Brand Identity in Lastoria signature typography — ultra-refined subtle wordmark */}
      <a
        href="#hero"
        onClick={(e) => handleNavClick(e, '#hero')}
        className={`relative z-50 font-lastoria text-[11px] sm:text-[12px] md:text-[13px] hover:text-accent transition-colors duration-200 select-none tracking-wider inline-block opacity-90 hover:opacity-100 ${
          useDarkText ? 'text-[#090909]' : 'text-white'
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
        onClick={() => setMobileMenuOpen((prev) => !prev)}
        className={`relative z-50 md:hidden p-2.5 -mr-2.5 focus:outline-none transition-colors cursor-pointer ${linkClass}`}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
      >
        <span className="relative block w-[18px] h-[18px]">
          <Menu
            size={18}
            className={`absolute inset-0 transition-all duration-300 ease-out ${
              mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
            }`}
          />
          <X
            size={18}
            className={`absolute inset-0 transition-all duration-300 ease-out ${
              mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
            }`}
          />
        </span>
      </button>

      {/* Mobile Drawer Overlay — animated seamlessly from top: 0 behind the nav header */}
      <div
        ref={drawerRef}
        aria-hidden={!mobileMenuOpen}
        style={{ visibility: 'hidden', pointerEvents: 'none', clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
        className="md:hidden fixed inset-0 bg-background/95 backdrop-blur-md z-40 pt-[72px] px-8 pb-8 flex flex-col justify-between touch-none will-change-[clip-path,opacity]"
      >
        <div className="flex flex-col">
          <div ref={drawerDividerRef} className="w-full h-px bg-border mb-8 will-change-transform" />
          <div className="flex flex-col space-y-6">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.label}
                ref={(el) => {
                  drawerLinksRef.current[idx] = el;
                }}
                href={link.href}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-geist text-2xl font-light tracking-[0.12em] uppercase text-white/90 hover:text-accent transition-colors py-1 will-change-transform"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div
          ref={drawerFooterRef}
          className="flex flex-col gap-2 text-[10px] font-mono tracking-widest text-muted/60 border-t border-border pt-6 uppercase will-change-transform"
        >
          <span className="font-lastoria text-xs leading-relaxed text-white block normal-case tracking-normal">
            Aditya Sharma
          </span>
          <span>FOLIO 26</span>
        </div>
      </div>
    </nav>
  );
}
