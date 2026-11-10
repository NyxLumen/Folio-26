import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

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

const ALL_WORDS = HEADLINE_LINES.flatMap((line) => line.words);
const ALL_CHAR_INDICES = ALL_WORDS.flatMap((w) => w.charIndices);

function getRandomIndices(exclude: number[] = []): number[] {
  const candidates = ALL_CHAR_INDICES.filter((idx) => !exclude.includes(idx));
  if (candidates.length === 0) return [ALL_CHAR_INDICES[0]];
  const primary = candidates[Math.floor(Math.random() * candidates.length)];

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

interface KineticHeadlineProps {
  onTimelineReady?: (tl: gsap.core.Timeline) => void;
  onEntranceComplete?: () => void;
}

export default function KineticHeadline({
  onTimelineReady,
  onEntranceComplete,
}: KineticHeadlineProps) {
  const [streamA, setStreamA] = useState<number[]>([]);
  const [streamB, setStreamB] = useState<number[]>([]);

  // DOM Refs for animation & coordinated transform system
  const containerRef = useRef<HTMLDivElement>(null);
  const solidLayerRef = useRef<HTMLDivElement>(null);
  const solidLine1Ref = useRef<HTMLDivElement>(null);
  const solidLine2Ref = useRef<HTMLDivElement>(null);

  const queenWrapperRef = useRef<HTMLDivElement>(null);
  const queenImgRef = useRef<HTMLImageElement>(null);

  const maskContainerRef = useRef<HTMLDivElement>(null);
  const outlineTextRef = useRef<HTMLDivElement>(null);
  const outlineLine1Ref = useRef<HTMLDivElement>(null);
  const outlineLine2Ref = useRef<HTMLDivElement>(null);

  // Kinetic state gate (only activates after entrance reaches 1.6s)
  const isKineticActiveRef = useRef(false);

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
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    let isMounted = true;
    const timeouts: number[] = [];
    const currentARef = { current: [] as number[] };
    const currentBRef = { current: [] as number[] };

    // Asynchronous letter interrupt loops
    const runStreamA = () => {
      if (!isMounted || !isKineticActiveRef.current) return;
      const pauseMs = 1300 + Math.random() * 200;
      const holdMs = 700;

      const t1 = window.setTimeout(() => {
        if (!isMounted || !isKineticActiveRef.current) return;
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

    const runStreamB = () => {
      if (!isMounted || !isKineticActiveRef.current) return;
      const pauseMs = 1300 + Math.random() * 200;
      const holdMs = 700;

      const t1 = window.setTimeout(() => {
        if (!isMounted || !isKineticActiveRef.current) return;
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

    const startKineticStreams = () => {
      if (!isMounted || prefersReducedMotion) return;
      isKineticActiveRef.current = true;
      const tA = window.setTimeout(runStreamA, 100);
      const tB = window.setTimeout(runStreamB, 850);
      timeouts.push(tA, tB);
    };

    // Coordinated transform state
    const idleState = { y: 0, rot: 0 };
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };
    let isEntranceComplete = false;

    // Apply coordinated transforms ensuring mask and typography NEVER drift
    const updateTransforms = () => {
      if (!isEntranceComplete || prefersReducedMotion) return;

      const headX = mouseCurrent.x * -2.5;
      const headY = mouseCurrent.y * -2.0;

      const queenX = mouseCurrent.x * 5.5;
      const queenY = mouseCurrent.y * 4.5;
      const curIdleY = idleState.y;
      const curRot = idleState.rot;

      // 1. Solid headline shifts opposing pointer
      if (solidLayerRef.current) {
        solidLayerRef.current.style.transform = `translate3d(${headX.toFixed(2)}px, ${headY.toFixed(2)}px, 0)`;
      }

      // 2. Queen image follows pointer + idle float & rotation
      if (queenImgRef.current) {
        queenImgRef.current.style.transform = `translate3d(${queenX.toFixed(2)}px, ${(curIdleY + queenY).toFixed(2)}px, 0) rotate(${curRot.toFixed(3)}deg)`;
      }

      // 3. Mask container mirrors Queen transform in 100% lockstep
      if (maskContainerRef.current) {
        maskContainerRef.current.style.transform = `translate3d(${queenX.toFixed(2)}px, ${(curIdleY + queenY).toFixed(2)}px, 0) rotate(${curRot.toFixed(3)}deg)`;
      }

      // 4. Outlined text inside mask counter-transforms so its net screen coordinates match headX, headY
      if (outlineTextRef.current) {
        outlineTextRef.current.style.transform = `rotate(${(-curRot).toFixed(3)}deg) translate3d(${(-queenX + headX).toFixed(2)}px, ${(-(curIdleY + queenY) + headY).toFixed(2)}px, 0)`;
      }
    };

    const tickerFn = () => {
      if (!isEntranceComplete || prefersReducedMotion || isTouch) return;
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.08;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.08;
      updateTransforms();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isEntranceComplete || prefersReducedMotion || isTouch) return;
      mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      mouseTarget.x = 0;
      mouseTarget.y = 0;
    };

    // GSAP context for isolated, leak-free animation lifecycle
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        // Immediate full display with zero animations
        isEntranceComplete = true;
        isKineticActiveRef.current = true;
        onEntranceComplete?.();
        return;
      }

      // Set initial pre-animation states
      gsap.set([solidLine1Ref.current, outlineLine1Ref.current], {
        clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        y: 45,
      });

      gsap.set([solidLine2Ref.current, outlineLine2Ref.current], {
        clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        y: 45,
      });

      gsap.set(queenImgRef.current, {
        y: 110,
        scale: 0.94,
        opacity: 0,
      });

      gsap.set(maskContainerRef.current, {
        opacity: 0,
      });

      // Master entrance timeline
      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          isEntranceComplete = true;
          onEntranceComplete?.();

          // 2. Queen Idle Animation — Doubled idle floating (~10-12px) & subtle rotation (~1.6deg)
          gsap.to(idleState, {
            y: 10,
            duration: 4.0,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            onUpdate: updateTransforms,
          });

          gsap.to(idleState, {
            rot: 1.6,
            duration: 4.8,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            onUpdate: updateTransforms,
          });

          if (!isTouch) {
            window.addEventListener('pointermove', handlePointerMove, { passive: true });
            document.documentElement.addEventListener('pointerleave', handlePointerLeave);
            gsap.ticker.add(tickerFn);
          }
        },
      });

      // 0.0s: Headline Line 1 reveal using vertical clipping + subtle upward movement
      tl.to(
        [solidLine1Ref.current, outlineLine1Ref.current],
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          y: 0,
          duration: 1.05,
          ease: 'power3.out',
        },
        0.0
      );

      // 0.16s: Headline Line 2 reveal slightly staggered
      tl.to(
        [solidLine2Ref.current, outlineLine2Ref.current],
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          y: 0,
          duration: 1.05,
          ease: 'power3.out',
        },
        0.16
      );

      // 0.5s: Chess Queen rising from below with smooth ease-out and subtle scale settle
      tl.to(
        queenImgRef.current,
        {
          y: 0,
          scale: 1.0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
        },
        0.5
      );

      // 1.2s: Outline interaction reveal
      tl.to(
        maskContainerRef.current,
        {
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
        },
        1.2
      );

      // 1.6s: Trigger activation of random typographic interruptions
      tl.call(
        () => {
          startKineticStreams();
        },
        [],
        1.6
      );

      // Share timeline with parent Hero (for nav & supporting copy synchronization)
      onTimelineReady?.(tl);

      // Delay entrance playback until the initial circle reveal loader settles
      const checkAndPlay = () => {
        const loader = document.querySelector('.fixed.inset-0.z-50');
        if (!loader) {
          tl.play();
        } else {
          requestAnimationFrame(checkAndPlay);
        }
      };

      const rafId = requestAnimationFrame(checkAndPlay);
      timeouts.push(rafId as unknown as number);
    }, containerRef);

    return () => {
      isMounted = false;
      timeouts.forEach((id) => clearTimeout(id));
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      gsap.ticker.remove(tickerFn);
      ctx.revert();
    };
  }, [onTimelineReady, onEntranceComplete]);

  // Union of active indices from both asynchronous streams
  const activeIndices = [...new Set([...streamA, ...streamB])];

  // Helper to render headline rows for both Solid (Layer 1) and Outlined (Layer 3)
  const renderRows = (isOutlined: boolean) => (
    <div
      ref={isOutlined ? outlineTextRef : solidLayerRef}
      aria-hidden="true"
      className="flex flex-col space-y-0 sm:space-y-1 md:space-y-2 w-full will-change-transform"
    >
      {HEADLINE_LINES.map((line, lineIndex) => {
        const isLine1 = lineIndex === 0;
        const lineRef = isOutlined
          ? isLine1
            ? outlineLine1Ref
            : outlineLine2Ref
          : isLine1
          ? solidLine1Ref
          : solidLine2Ref;

        return (
          <div
            key={lineIndex}
            ref={lineRef}
            className={`w-full flex flex-wrap items-baseline gap-x-[0.16em] tracking-tight leading-[0.82] ${
              isLine1 ? 'justify-start text-left' : 'justify-end text-right'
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
                      {/* Red Rectangular Block behind interrupted character (Only in Solid Layer 1) */}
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
        );
      })}
    </div>
  );

  return (
    <div ref={containerRef} className="relative select-none w-full">
      {/* Screen-reader accessible semantic heading */}
      <h1 className="sr-only">Digital Designer &amp; Creative Developer</h1>

      {/* ========================================================================= */}
      {/* LAYER 1: Solid Headline Typography (Bottom, z-10)                          */}
      {/* Letters outside queen silhouette remain solid white with red interrupts   */}
      {/* ========================================================================= */}
      <div className="relative z-10">
        {renderRows(false)}
      </div>

      {/* ========================================================================= */}
      {/* LAYER 2: Central Red Chess Queen (Middle, z-20)                           */}
      {/* Height: 4.2em — dominant centerpiece rising through both lines             */}
      {/* ========================================================================= */}
      <div
        ref={queenWrapperRef}
        className="absolute inset-0 pointer-events-none select-none z-20 flex items-center justify-center overflow-visible"
        aria-hidden="true"
      >
        <img
          ref={queenImgRef}
          src="/queen.png"
          alt=""
          style={{
            height: '4.2em',
            width: 'auto',
            maxHeight: 'none',
            maxWidth: 'none',
          }}
          className="object-contain select-none pointer-events-none will-change-transform"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* ========================================================================= */}
      {/* LAYER 3: Outlined Headline Typography Masked by Queen Silhouette (Top, z-30)*/}
      {/* Uses CSS mask-image so only letters intersecting the queen are outlined   */}
      {/* ========================================================================= */}
      <div
        ref={maskContainerRef}
        className="absolute inset-0 pointer-events-none select-none z-30 will-change-transform"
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
        {renderRows(true)}
      </div>
    </div>
  );
}
