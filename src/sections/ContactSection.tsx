import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { gsap } from '@/lib/gsap';

const CONTACT_EMAIL = 'hello@byadityasharma.me';

export interface ContactSectionRefs {
  stage: HTMLElement | null;
  heading: HTMLHeadingElement | null;
  leftHand: HTMLDivElement | null;
  rightHand: HTMLDivElement | null;
  ctaMeta: HTMLDivElement | null;
  footerBar: HTMLDivElement | null;
}

interface ContactSectionProps {
  contactRefs?: MutableRefObject<ContactSectionRefs>;
}

export default function ContactSection({ contactRefs }: ContactSectionProps) {
  const stageRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const leftHandWrapRef = useRef<HTMLDivElement>(null);
  const rightHandWrapRef = useRef<HTMLDivElement>(null);
  const leftParallaxRef = useRef<HTMLDivElement>(null);
  const rightParallaxRef = useRef<HTMLDivElement>(null);
  const ctaMetaRef = useRef<HTMLDivElement>(null);
  const footerBarRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (contactRefs) {
      contactRefs.current = {
        stage: stageRef.current,
        heading: headingRef.current,
        leftHand: leftHandWrapRef.current,
        rightHand: rightHandWrapRef.current,
        ctaMeta: ctaMetaRef.current,
        footerBar: footerBarRef.current,
      };
    }
  }, [contactRefs]);

  useEffect(() => {
    const stage = stageRef.current;
    const leftParallax = leftParallaxRef.current;
    const rightParallax = rightParallaxRef.current;

    if (!stage || !leftParallax || !rightParallax) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isTouch) return;

    let removeListeners: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const lx = gsap.quickTo(leftParallax, 'x', { duration: 0.65, ease: 'power3.out' });
      const ly = gsap.quickTo(leftParallax, 'y', { duration: 0.65, ease: 'power3.out' });
      const rx = gsap.quickTo(rightParallax, 'x', { duration: 0.65, ease: 'power3.out' });
      const ry = gsap.quickTo(rightParallax, 'y', { duration: 0.65, ease: 'power3.out' });

      const onPointerMove = (e: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        lx(nx * 14);
        ly(ny * 10);
        rx(-nx * 14);
        ry(-ny * 10);
      };

      const onPointerLeave = () => {
        lx(0);
        ly(0);
        rx(0);
        ry(0);
      };

      stage.addEventListener('pointermove', onPointerMove, { passive: true });
      stage.addEventListener('pointerleave', onPointerLeave);
      removeListeners = () => {
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerleave', onPointerLeave);
      };
    }, stageRef);

    return () => {
      removeListeners?.();
      ctx.revert();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={stageRef}
      data-section="contact"
      aria-label="Contact"
      className="pointer-events-none absolute inset-0 z-[38] w-full h-full bg-transparent text-white overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-7 sm:pb-9"
    >
      {/* Center Stage: Giant "Get in touch" + Reaching Chiaroscuro Hands */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full my-auto">
        {/* Background Giant Display Copy */}
        <h2
          ref={headingRef}
          className="relative z-10 w-full text-center font-nohemi font-normal text-white select-none whitespace-nowrap text-[clamp(3.2rem,14.8vw,14rem)] sm:text-[clamp(3.6rem,14.8vw,14rem)] [@media(max-height:560px)]:text-[clamp(2.6rem,10vw,6rem)] leading-[0.9] tracking-[-0.04em] px-2 will-change-transform"
        >
          Get in touch
        </h2>

        {/* Left Hand (Bottom-Left entering over "Get in") */}
        <div
          ref={leftHandWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute -left-[16%] sm:-left-[3%] bottom-[8%] sm:bottom-[14%] [@media(max-height:560px)]:bottom-[4%] z-20 w-[68vw] sm:w-[54vw] md:w-[48vw] lg:w-[44vw] [@media(max-height:560px)]:w-[32vw] max-w-[760px] will-change-transform"
        >
          <div ref={leftParallaxRef} className="w-full will-change-transform">
            <img
              src="/images/hand-left.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto select-none -rotate-[28deg] sm:rotate-0 drop-shadow-[0_24px_48px_rgba(9,9,9,0.95)]"
            />
          </div>
        </div>

        {/* Right Hand (Top-Right entering over "touch") */}
        <div
          ref={rightHandWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute -right-[16%] sm:-right-[3%] top-[12%] sm:top-[16%] [@media(max-height:560px)]:top-[8%] z-20 w-[66vw] sm:w-[52vw] md:w-[46vw] lg:w-[42vw] [@media(max-height:560px)]:w-[30vw] max-w-[740px] will-change-transform"
        >
          <div ref={rightParallaxRef} className="w-full will-change-transform">
            <img
              src="/images/hand-right.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto select-none -rotate-[28deg] sm:rotate-0 drop-shadow-[0_24px_48px_rgba(9,9,9,0.95)]"
            />
          </div>
        </div>

        {/* Centered Email CTA + Social Outline Buttons just below "Get in touch" */}
        <div
          ref={ctaMetaRef}
          className="relative z-30 mt-6 sm:mt-8 flex flex-col items-center gap-4 sm:gap-5 w-full px-6"
        >
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group inline-flex items-center gap-2.5 sm:gap-3 font-geist font-light text-[18px] sm:text-3xl md:text-4xl tracking-tight text-white/95 hover:text-white transition-colors cursor-pointer focus:outline-none"
            aria-label={`Copy email address ${CONTACT_EMAIL}`}
          >
            <span className="border-b border-white/20 group-hover:border-[#F00038] transition-colors pb-1">
              {CONTACT_EMAIL}
            </span>
            <span
              className={`font-geist-mono text-[10px] uppercase tracking-[0.2em] text-[#F00038] transition-opacity ${
                copied ? 'opacity-100' : 'opacity-70 sm:opacity-0 sm:group-hover:opacity-100'
              }`}
            >
              {copied ? 'Copied' : 'Copy'}
            </span>
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="https://x.com/AdityaSharmaSMH"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border-2 border-white/35 text-white/90 hover:border-[#F00038] hover:text-white font-geist-mono text-xs sm:text-sm uppercase tracking-[0.2em] transition-colors"
            >
              X
            </a>
            <a
              href="https://www.linkedin.com/in/adityasharmahere"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border-2 border-white/35 text-white/90 hover:border-[#F00038] hover:text-white font-geist-mono text-xs sm:text-sm uppercase tracking-[0.2em] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div
        ref={footerBarRef}
        className="relative z-30 w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 flex items-center justify-end"
      >
        <p className="font-geist-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
          &copy; {new Date().getFullYear()} Aditya Sharma. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
