import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

interface SignatureLoaderProps {
  onSignatureDone?: () => void;
}

export default function SignatureLoader({ onSignatureDone }: SignatureLoaderProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const strokePathRef = useRef<SVGPathElement>(null);
  const fullMaskRef = useRef<SVGRectElement>(null);

  // Handwritten cursive sweep path coordinating through "Aditya Sharma" in viewBox 800x200
  const signaturePathD = `
    M 100,85
    C 115,55 135,45 150,55
    C 165,70 160,135 155,145
    C 150,150 175,90 195,85
    C 215,80 205,120 220,130
    C 235,140 245,65 255,60
    C 265,55 260,130 270,135
    C 280,140 285,100 295,95
    C 305,90 300,130 315,135
    C 325,140 330,75 340,70
    C 350,65 345,130 360,135
    C 370,140 380,105 385,115
    C 390,130 380,175 375,185
    C 370,195 390,125 410,110
    C 425,100 425,135 440,135
    C 455,135 465,105 480,95
    C 495,85 510,50 530,55
    C 550,60 525,105 535,125
    C 545,145 565,100 575,70
    C 585,55 580,130 595,135
    C 605,140 615,105 630,115
    C 640,125 640,135 655,135
    C 665,135 670,105 685,110
    C 695,115 700,135 715,135
    C 725,135 730,105 745,110
    C 760,115 765,135 780,135
    C 790,135 795,150 780,155
    C 750,165 620,165 500,165
    C 380,165 260,165 180,165
  `.replace(/\s+/g, ' ').trim();

  useEffect(() => {
    const path = strokePathRef.current;
    if (!path) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (fullMaskRef.current) {
        fullMaskRef.current.style.opacity = '1';
      }
      onSignatureDone?.();
      return;
    }

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Guarantee complete reveal across all device bounds
          if (fullMaskRef.current) {
            fullMaskRef.current.style.opacity = '1';
          }
          onSignatureDone?.();
        },
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1.75,
        ease: 'power2.inOut',
      });
    }, svgRef);

    return () => ctx.revert();
  }, [onSignatureDone]);

  return (
    <div className="relative flex items-center justify-center p-4">
      <svg
        ref={svgRef}
        viewBox="0 0 840 210"
        className="w-[85vw] max-w-[560px] md:max-w-[680px] h-auto select-none overflow-visible"
        aria-label="Aditya Sharma"
      >
        <defs>
          <mask id="signature-handwritten-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="840" height="210">
            {/* Base blackout mask */}
            <rect x="0" y="0" width="840" height="210" fill="black" />
            
            {/* Animated writing stroke reveals text */}
            <path
              ref={strokePathRef}
              d={signaturePathD}
              fill="none"
              stroke="white"
              strokeWidth="72"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Full reveal rectangle triggered on stroke completion */}
            <rect
              ref={fullMaskRef}
              x="0"
              y="0"
              width="840"
              height="210"
              fill="white"
              style={{ opacity: 0, transition: 'opacity 0.15s ease-out' }}
            />
          </mask>
        </defs>

        {/* Text rendered in Holiday typeface masked by progressive handwriting stroke */}
        <g mask="url(#signature-handwritten-mask)">
          <text
            x="420"
            y="132"
            textAnchor="middle"
            className="fill-white text-[74px] sm:text-[84px] md:text-[96px] tracking-wide select-none"
            style={{
              fontFamily: "'Holiday', cursive",
            }}
          >
            Aditya Sharma
          </text>
        </g>
      </svg>
    </div>
  );
}
