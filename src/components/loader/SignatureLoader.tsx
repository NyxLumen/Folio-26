import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

interface SignatureLoaderProps {
  onSignatureDone?: () => void;
}

interface StrokeDef {
  id: string;
  d: string;
  duration: number;
  pauseAfter?: number;
}

// Sequential cursive strokes matching the authentic handwritten formation of "Aditya Sharma"
const WRITING_STROKES: StrokeDef[] = [
  // 1. Capital 'A' entry swirl & descending main stem
  {
    id: 'stroke-A-1',
    d: 'M 105,130 C 95,95 110,65 130,55 C 145,45 155,75 150,115 C 146,135 142,150 140,155',
    duration: 0.22,
  },
  // 2. Capital 'A' cross-loop & upward connector into 'd'
  {
    id: 'stroke-A-2',
    d: 'M 125,115 C 140,110 165,115 185,120 C 195,122 205,128 215,135',
    duration: 0.14,
  },
  // 3. 'd' oval counter, rising tall ascender loop, straight downward pull & exit
  {
    id: 'stroke-d',
    d: 'M 245,120 C 235,105 215,110 215,128 C 215,145 235,150 248,135 C 255,125 255,80 258,55 C 260,75 258,130 262,148 C 265,152 272,148 280,138',
    duration: 0.18,
  },
  // 4. 'i' rising entry & downward stem
  {
    id: 'stroke-i',
    d: 'M 280,138 C 290,122 295,110 300,115 C 305,120 302,142 308,148 C 314,152 322,145 328,135',
    duration: 0.11,
  },
  // 5. 't' rising stem & downward baseline curve
  {
    id: 'stroke-t',
    d: 'M 328,135 C 335,115 338,85 342,80 C 345,95 342,130 345,148 C 348,152 355,148 365,135',
    duration: 0.13,
  },
  // 6. 'y' valley undercurve, plunging descender & crossing loop
  {
    id: 'stroke-y',
    d: 'M 365,135 C 372,118 382,118 385,132 C 388,145 395,120 402,118 C 408,125 402,165 398,185 C 392,205 380,195 388,175 C 395,155 412,140 425,132',
    duration: 0.22,
  },
  // 7. 'a' oval body & right-hand downward stem exit
  {
    id: 'stroke-a1',
    d: 'M 445,122 C 435,112 422,120 422,132 C 422,148 438,150 448,138 C 452,130 452,142 455,148 C 458,152 468,145 478,135',
    duration: 0.16,
  },
  // 8. Pen Lift: Crossbar on 't'
  {
    id: 'stroke-t-bar',
    d: 'M 330,102 C 340,100 355,100 365,98',
    duration: 0.08,
  },
  // 9. Pen Lift: Dot over 'i'
  {
    id: 'stroke-i-dot',
    d: 'M 299,92 C 301,90 302,94 300,96',
    duration: 0.05,
    pauseAfter: 0.12, // Natural deliberate pause when lifting pen to write "Sharma"
  },
  // 10. Capital 'S' crest, sweeping spine & wide base swirl
  {
    id: 'stroke-S',
    d: 'M 505,125 C 495,85 520,55 540,50 C 560,45 548,90 535,115 C 522,138 535,155 558,150 C 572,146 585,130 598,118',
    duration: 0.24,
  },
  // 11. 'h' high looping ascender & arched shoulder
  {
    id: 'stroke-h',
    d: 'M 598,118 C 608,95 618,65 622,58 C 625,75 620,130 622,148 C 628,130 640,118 650,118 C 658,118 658,138 662,148 C 665,152 672,145 680,135',
    duration: 0.18,
  },
  // 12. 'a' oval body & stem
  {
    id: 'stroke-a2',
    d: 'M 700,122 C 690,112 678,120 678,132 C 678,148 692,150 702,138 C 705,130 706,142 708,148 C 712,152 720,145 728,135',
    duration: 0.14,
  },
  // 13. 'r' rising stem & shoulder notch
  {
    id: 'stroke-r',
    d: 'M 728,135 C 735,120 740,115 745,116 C 752,118 750,138 752,148 C 755,152 762,145 770,135',
    duration: 0.12,
  },
  // 14. 'm' triple downward arch cadence
  {
    id: 'stroke-m',
    d: 'M 770,135 C 775,122 782,118 788,125 C 792,135 790,145 792,150 C 798,125 808,118 815,125 C 818,135 816,145 818,150 C 825,125 835,118 842,125 C 846,135 845,145 848,150 C 852,152 860,145 868,135',
    duration: 0.22,
  },
  // 15. 'a' final letter
  {
    id: 'stroke-a3',
    d: 'M 885,122 C 875,112 865,120 865,132 C 865,148 878,150 888,138 C 892,130 892,142 895,148 C 898,152 905,148 912,140',
    duration: 0.15,
  },
  // 16. Confident finishing signature swash extending beneath
  {
    id: 'stroke-swash',
    d: 'M 905,145 C 860,165 720,172 580,174 C 440,175 300,174 210,172',
    duration: 0.22,
  },
];

export default function SignatureLoader({ onSignatureDone }: SignatureLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const strokeRefs = useRef<{ [key: string]: SVGPathElement | null }>({});
  const fullMaskRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (fullMaskRef.current) {
        fullMaskRef.current.style.opacity = '1';
      }
      onSignatureDone?.();
      return;
    }

    // Set initial dasharray & dashoffset for all individual strokes
    WRITING_STROKES.forEach((stroke) => {
      const path = strokeRefs.current[stroke.id];
      if (path) {
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
      }
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Open 100% full mask cleanly once writing finishes
          if (fullMaskRef.current) {
            fullMaskRef.current.style.opacity = '1';
          }
          onSignatureDone?.();
        },
      });

      // Sequential stroke execution with natural handwriting rhythm
      WRITING_STROKES.forEach((stroke) => {
        const path = strokeRefs.current[stroke.id];
        if (path) {
          tl.to(path, {
            strokeDashoffset: 0,
            duration: stroke.duration,
            ease: 'power1.inOut',
          });

          if (stroke.pauseAfter) {
            tl.to({}, { duration: stroke.pauseAfter });
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onSignatureDone]);

  return (
    <div ref={containerRef} className="relative flex items-center justify-center p-4">
      <svg
        viewBox="0 0 960 220"
        className="w-[90vw] max-w-[620px] md:max-w-[760px] h-auto select-none overflow-visible"
        aria-label="Aditya Sharma"
      >
        <defs>
          <mask id="authentic-pen-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="220">
            {/* Opaque black background masks everything */}
            <rect x="0" y="0" width="960" height="220" fill="black" />

            {/* Individual progressive writing strokes */}
            {WRITING_STROKES.map((stroke) => (
              <path
                key={stroke.id}
                ref={(el) => {
                  strokeRefs.current[stroke.id] = el;
                }}
                d={stroke.d}
                fill="none"
                stroke="white"
                strokeWidth="60"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

            {/* Full reveal rectangle triggered when all strokes conclude */}
            <rect
              ref={fullMaskRef}
              x="0"
              y="0"
              width="960"
              height="220"
              fill="white"
              style={{ opacity: 0, transition: 'opacity 0.15s ease-out' }}
            />
          </mask>
        </defs>

        {/* Crisp Holiday Typeface Signature, revealed progressively by authentic pen strokes */}
        <g mask="url(#authentic-pen-mask)">
          <text
            x="480"
            y="142"
            textAnchor="middle"
            className="fill-white text-[80px] sm:text-[92px] md:text-[104px] tracking-wide select-none"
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
