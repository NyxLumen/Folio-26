import { useState, useEffect, useRef } from 'react';

interface HeadlineWord {
  text: string;
  charIndices: number[];
}

interface HeadlineLine {
  words: HeadlineWord[];
}

// Pre-structured line & word breakdown with character indexing
const HEADLINE_LINES: HeadlineLine[] = [
  {
    words: [
      { text: 'DIGITAL', charIndices: [0, 1, 2, 3, 4, 5, 6] },
      { text: 'DESIGNER', charIndices: [7, 8, 9, 10, 11, 12, 13, 14] },
    ],
  },
  {
    words: [
      { text: '&', charIndices: [15] },
      { text: 'CREATIVE', charIndices: [16, 17, 18, 19, 20, 21, 22, 23] },
      { text: 'DEVELOPER', charIndices: [24, 25, 26, 27, 28, 29, 30, 31, 32] },
    ],
  },
];

// Curated interruption patterns: [character indices, hold time ms, pause after ms]
const INTERRUPTION_CHOREOGRAPHY: { indices: number[]; holdMs: number; pauseMs: number }[] = [
  { indices: [2], holdMs: 220, pauseMs: 2800 }, // 'G' in DIGITAL
  { indices: [10], holdMs: 240, pauseMs: 3400 }, // 'I' in DESIGNER
  { indices: [20, 21], holdMs: 260, pauseMs: 2400 }, // 'TI' in CREATIVE
  { indices: [0], holdMs: 200, pauseMs: 3800 }, // 'D' in DIGITAL
  { indices: [29], holdMs: 240, pauseMs: 2900 }, // 'O' in DEVELOPER
  { indices: [15], holdMs: 220, pauseMs: 3200 }, // '&'
  { indices: [8, 9], holdMs: 250, pauseMs: 2600 }, // 'ES' in DESIGNER
  { indices: [26], holdMs: 210, pauseMs: 3600 }, // 'V' in DEVELOPER
];

export default function KineticHeadline() {
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const timeoutRef = useRef<number | null>(null);
  const patternIndexRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let isMounted = true;

    const scheduleNext = () => {
      if (!isMounted) return;

      const pattern = INTERRUPTION_CHOREOGRAPHY[patternIndexRef.current];
      patternIndexRef.current = (patternIndexRef.current + 1) % INTERRUPTION_CHOREOGRAPHY.length;

      // Variable pause before triggering font interruption
      timeoutRef.current = window.setTimeout(() => {
        if (!isMounted) return;

        // Abruptly switch to Citadel with red block
        setActiveIndices(pattern.indices);

        // Hold briefly
        timeoutRef.current = window.setTimeout(() => {
          if (!isMounted) return;

          // Abruptly return to normal Moara state
          setActiveIndices([]);

          // Schedule next interruption
          scheduleNext();
        }, pattern.holdMs);
      }, pattern.pauseMs);
    };

    // Initial delay so the hero settles after loader reveal
    timeoutRef.current = window.setTimeout(scheduleNext, 2000);

    return () => {
      isMounted = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="relative select-none w-full">
      {/* Screen-reader accessible semantic heading */}
      <h1 className="sr-only">Digital Designer &amp; Creative Developer</h1>

      {/* Visual editorial kinetic headline commanding the viewport */}
      <div aria-hidden="true" className="flex flex-col space-y-0 sm:space-y-1 md:space-y-2 w-full">
        {HEADLINE_LINES.map((line, lineIndex) => (
          <div
            key={lineIndex}
            className={`w-full flex flex-wrap items-baseline gap-x-[0.16em] tracking-tight leading-[0.82] text-white ${
              lineIndex === 0
                ? 'justify-start text-left'
                : 'justify-end text-right'
            }`}
          >
            {line.words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-flex items-baseline whitespace-nowrap">
                {word.text.split('').map((char, charInWordIndex) => {
                  const globalIndex = word.charIndices[charInWordIndex];
                  const isInterrupted = activeIndices.includes(globalIndex);

                  return (
                    <span
                      key={charInWordIndex}
                      className="relative inline-block select-none align-baseline leading-none overflow-visible"
                    >
                      {/* Red Rectangular Block behind interrupted character */}
                      <span
                        className="absolute -top-[0.1em] -bottom-[0.1em] -left-[0.08em] -right-[0.08em] bg-accent z-0 pointer-events-none transition-none"
                        style={{
                          opacity: isInterrupted ? 1 : 0,
                          visibility: isInterrupted ? 'visible' : 'hidden',
                        }}
                      />

                      {/* Primary Bebas Neue Character */}
                      <span
                        className="relative z-10 font-bebas text-white transition-none"
                        style={{
                          visibility: isInterrupted ? 'hidden' : 'visible',
                        }}
                      >
                        {char}
                      </span>

                      {/* Interrupted Petit Formal Script Character */}
                      <span
                        className="absolute inset-0 z-10 flex items-center justify-center font-petite-formal text-white transition-none text-[0.85em] font-normal"
                        style={{
                          visibility: isInterrupted ? 'visible' : 'hidden',
                        }}
                      >
                        {char}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
