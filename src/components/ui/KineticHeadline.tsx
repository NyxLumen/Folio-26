import { useState, useEffect } from 'react';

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

// Flattened word and character references for dynamic random selection
const ALL_WORDS = HEADLINE_LINES.flatMap((line) => line.words);
const ALL_CHAR_INDICES = ALL_WORDS.flatMap((w) => w.charIndices);

function getRandomIndices(exclude: number[] = []): number[] {
  const candidates = ALL_CHAR_INDICES.filter((idx) => !exclude.includes(idx));
  if (candidates.length === 0) return [ALL_CHAR_INDICES[0]];
  const primary = candidates[Math.floor(Math.random() * candidates.length)];

  // 15% chance to pair with adjacent character in the same word
  if (Math.random() < 0.15) {
    const parentWord = ALL_WORDS.find((w) => w.charIndices.includes(primary));
    if (parentWord) {
      const idxInWord = parentWord.charIndices.indexOf(primary);
      const nextIdx = parentWord.charIndices[idxInWord + 1];
      if (nextIdx !== undefined && !exclude.includes(nextIdx)) {
        return [primary, nextIdx];
      }
    }
  }

  return [primary];
}

export default function KineticHeadline() {
  const [streamA, setStreamA] = useState<number[]>([]);
  const [streamB, setStreamB] = useState<number[]>([]);

  // Helper to trigger fluid puff behind interrupted letters
  const triggerFluidAtIndices = (indices: number[]) => {
    if (typeof window === 'undefined') return;
    requestAnimationFrame(() => {
      indices.forEach((idx) => {
        const elem = document.querySelector(`[data-char-idx="${idx}"]`);
        if (elem) {
          const rect = elem.getBoundingClientRect();
          const x = (rect.left + rect.width * 0.5) / window.innerWidth;
          const y = (rect.top + rect.height * 0.5) / window.innerHeight;
          window.dispatchEvent(
            new CustomEvent('fluid-inject', {
              detail: { x, y, color: [0.894, 0.031, 0.016] },
            })
          );
        }
      });
    });
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let isMounted = true;
    const timeouts: number[] = [];

    const currentARef = { current: [] as number[] };
    const currentBRef = { current: [] as number[] };

    // Asynchronous Stream 1: Random letter interruptions with ~0.7s hold and variable 1.3s - 1.5s interval
    const runStreamA = () => {
      if (!isMounted) return;
      const pauseMs = 1300 + Math.random() * 200; // variable 1.3s - 1.5s before next one
      const holdMs = 700; // 0.7s hold

      const t1 = window.setTimeout(() => {
        if (!isMounted) return;
        const picked = getRandomIndices(currentBRef.current);
        currentARef.current = picked;
        setStreamA(picked);
        triggerFluidAtIndices(picked);

        const t2 = window.setTimeout(() => {
          if (!isMounted) return;
          currentARef.current = [];
          setStreamA([]);
          runStreamA();
        }, holdMs);
        timeouts.push(t2);
      }, pauseMs);
      timeouts.push(t1);
    };

    // Asynchronous Stream 2: Random letter interruptions running async to Stream 1
    const runStreamB = () => {
      if (!isMounted) return;
      const pauseMs = 1300 + Math.random() * 200;
      const holdMs = 700; // 0.7s hold

      const t1 = window.setTimeout(() => {
        if (!isMounted) return;
        const picked = getRandomIndices(currentARef.current);
        currentBRef.current = picked;
        setStreamB(picked);
        triggerFluidAtIndices(picked);

        const t2 = window.setTimeout(() => {
          if (!isMounted) return;
          currentBRef.current = [];
          setStreamB([]);
          runStreamB();
        }, holdMs);
        timeouts.push(t2);
      }, pauseMs);
      timeouts.push(t1);
    };

    // Initial staggered launch so they begin at different beats after loader settles
    const startA = window.setTimeout(runStreamA, 1200);
    const startB = window.setTimeout(runStreamB, 1950);
    timeouts.push(startA, startB);

    return () => {
      isMounted = false;
      timeouts.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Union of active indices from both asynchronous streams
  const activeIndices = [...new Set([...streamA, ...streamB])];

  // Shared headline line renderer
  // When isOutlined=false (Layer 1): Solid white characters + red background blocks
  // When isOutlined=true (Layer 3): Hollow white stroked characters (transparent fill, 1-1.35px stroke)
  const renderHeadlineRows = (isOutlined: boolean) => (
    <div
      aria-hidden="true"
      className="flex flex-col space-y-0 sm:space-y-1 md:space-y-2 w-full"
    >
      {HEADLINE_LINES.map((line, lineIndex) => (
        <div
          key={lineIndex}
          className={`w-full flex flex-wrap items-baseline gap-x-[0.16em] tracking-tight leading-[0.82] ${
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
                    data-char-idx={isOutlined ? undefined : globalIndex}
                    className="relative inline-block select-none align-baseline leading-none overflow-visible"
                  >
                    {/* Red Rectangular Block behind interrupted character (Matching Queen #E40804) */}
                    {!isOutlined && (
                      <span
                        className="absolute -top-[0.1em] -bottom-[0.1em] -left-[0.08em] -right-[0.08em] bg-[#E40804] z-0 pointer-events-none transition-none"
                        style={{
                          opacity: isInterrupted ? 1 : 0,
                          visibility: isInterrupted ? 'visible' : 'hidden',
                        }}
                      />
                    )}

                    {/* Primary Bebas Neue Character */}
                    <span
                      className="relative z-10 font-bebas transition-none"
                      style={{
                        visibility: isInterrupted ? 'hidden' : 'visible',
                        ...(isOutlined
                          ? {
                              color: 'transparent',
                              WebkitTextStroke: 'clamp(1px, 0.12vw, 1.35px) #ffffff',
                            }
                          : {
                              color: '#ffffff',
                            }),
                      }}
                    >
                      {char}
                    </span>

                    {/* Interrupted Petit Formal Script Character */}
                    <span
                      className="absolute inset-0 z-10 flex items-center justify-center font-petite-formal transition-none text-[0.85em] font-normal"
                      style={{
                        visibility: isInterrupted ? 'visible' : 'hidden',
                        ...(isOutlined
                          ? {
                              color: 'transparent',
                              WebkitTextStroke: 'clamp(1px, 0.12vw, 1.25px) #ffffff',
                            }
                          : {
                              color: '#ffffff',
                            }),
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
  );

  return (
    <div className="relative select-none w-full">
      {/* Screen-reader accessible semantic heading */}
      <h1 className="sr-only">Digital Designer &amp; Creative Developer</h1>

      {/* ========================================================================= */}
      {/* LAYER 1: Solid Headline Typography (Bottom, z-10)                          */}
      {/* Letters outside queen silhouette remain solid white with red interrupts   */}
      {/* ========================================================================= */}
      <div className="relative z-10">
        {renderHeadlineRows(false)}
      </div>

      {/* ========================================================================= */}
      {/* LAYER 2: Central Red Chess Queen (Middle, z-20)                           */}
      {/* Increased by ~45% (height: 4.2em) so it towers over both headline lines    */}
      {/* ========================================================================= */}
      <div
        className="absolute inset-0 pointer-events-none select-none z-20 flex items-center justify-center overflow-visible"
        aria-hidden="true"
      >
        <img
          src="/queen.png"
          alt=""
          style={{
            height: '4.2em',
            width: 'auto',
            maxHeight: 'none',
            maxWidth: 'none',
          }}
          className="object-contain select-none pointer-events-none"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* ========================================================================= */}
      {/* LAYER 3: Outlined Headline Typography Masked by Queen Silhouette (Top, z-30)*/}
      {/* Uses CSS mask-image so only letters intersecting the queen are outlined   */}
      {/* ========================================================================= */}
      <div
        className="absolute inset-0 pointer-events-none select-none z-30"
        style={{
          WebkitMaskImage: 'url(/queen.png)',
          WebkitMaskPosition: 'center center',
          WebkitMaskSize: 'auto 4.2em',
          WebkitMaskRepeat: 'no-repeat',
          maskImage: 'url(/queen.png)',
          maskPosition: 'center center',
          maskSize: 'auto 4.2em',
          maskRepeat: 'no-repeat',
        }}
        aria-hidden="true"
      >
        {renderHeadlineRows(true)}
      </div>
    </div>
  );
}
