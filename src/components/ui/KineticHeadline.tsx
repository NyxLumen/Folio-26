import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useSharedQueen } from '@/context/SharedQueenContext';
import Queen3DCanvas from './Queen3DCanvas';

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
  loaderComplete?: boolean;
}

export default function KineticHeadline({
  onTimelineReady,
  onEntranceComplete,
  loaderComplete,
}: KineticHeadlineProps) {
  const { registerQueenRefs, setIsEntranceComplete } = useSharedQueen();
  const [streamA, setStreamA] = useState<number[]>([]);
  const [streamB, setStreamB] = useState<number[]>([]);

  // DOM Refs for animation & coordinated transform system
  const containerRef = useRef<HTMLDivElement>(null);
  const solidLayerRef = useRef<HTMLDivElement>(null);

  const queenWrapperRef = useRef<HTMLDivElement>(null);
  const queenImgRef = useRef<HTMLDivElement>(null);

  const maskContainerRef = useRef<HTMLDivElement>(null);
  const outlineTextRef = useRef<HTMLDivElement>(null);

  // Idle motion suspension control for shared transition (1 = full idle, 0 = suspended)
  const idleWeightRef = useRef({ value: 1 });

  // Kinetic state gate (only activates after entrance settles)
  const isKineticActiveRef = useRef(false);

  // Timeline reference & play gate
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const loaderCompleteRef = useRef(loaderComplete);
  loaderCompleteRef.current = loaderComplete;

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

  // Play timeline immediately when loaderComplete becomes true
  useEffect(() => {
    if (loaderComplete) {
      if (containerRef.current && queenWrapperRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const heroCenterY = rect.top + window.scrollY + rect.height / 2;
        const viewportCenterY = window.innerHeight / 2;
        gsap.set(queenWrapperRef.current, { y: heroCenterY - viewportCenterY });
      }
      if (tlRef.current) {
        tlRef.current.play();
      }
    }
  }, [loaderComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    let isMounted = true;
    let rafId: number | null = null;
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

    // Coordinated transform state (x, y, rot)
    const idleState = { x: 0, y: 0, rot: 0 };
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };
    let isEntranceComplete = false;

    // Apply coordinated transforms ensuring mask and typography NEVER drift
    const updateTransforms = () => {
      if (!isEntranceComplete || prefersReducedMotion) return;

      const idleW = idleWeightRef.current.value;
      const headX = mouseCurrent.x * -2.5 * idleW;
      const headY = mouseCurrent.y * -2.0 * idleW;

      const queenX = (mouseCurrent.x * 5.5 + idleState.x) * idleW;
      const queenY = (mouseCurrent.y * 4.5 + idleState.y) * idleW;
      const curRot = idleState.rot * idleW;

      // 1. Solid headline shifts opposing pointer
      if (solidLayerRef.current) {
        solidLayerRef.current.style.transform = `translate3d(${headX.toFixed(2)}px, ${headY.toFixed(2)}px, 0)`;
      }

      // 2. Inner Queen frame receives entrance + organic idle + parallax
      if (queenImgRef.current) {
        queenImgRef.current.style.transform = `translate3d(${queenX.toFixed(2)}px, ${queenY.toFixed(2)}px, 0) rotate(${curRot.toFixed(3)}deg)`;
      }

      // 3. Outlined text inside Queen's mask counter-transforms so its screen coordinates lock to solidLayerRef
      if (outlineTextRef.current) {
        outlineTextRef.current.style.transform = `translate(-50%, -50%) rotate(${(-curRot).toFixed(3)}deg) translate3d(${(-queenX + headX).toFixed(2)}px, ${(-queenY + headY).toFixed(2)}px, 0)`;
      }
    };

    // Calculate vertical offset between headline center and viewport center
    const calculateStartDeltaY = () => {
      if (!containerRef.current) return 0;
      const rect = containerRef.current.getBoundingClientRect();
      const heroCenterY = rect.top + window.scrollY + rect.height / 2;
      const viewportCenterY = window.innerHeight / 2;
      return heroCenterY - viewportCenterY;
    };

    const updateWrapperInitialPosition = () => {
      if (!queenWrapperRef.current) return;
      const deltaY = calculateStartDeltaY();
      gsap.set(queenWrapperRef.current, { y: deltaY, scale: 1.0, opacity: 1 });
      if (outlineTextRef.current && containerRef.current) {
        outlineTextRef.current.style.width = `${containerRef.current.clientWidth}px`;
      }
    };

    // Register queen with SharedQueenContext
    registerQueenRefs({
      wrapper: queenWrapperRef.current,
      img: queenImgRef.current,
      container: containerRef.current,
      solidLayer: solidLayerRef.current,
      maskContainer: maskContainerRef.current,
      setIdleWeight: (val: number) => {
        idleWeightRef.current.value = val;
        updateTransforms();
      },
    });

    updateWrapperInitialPosition();
    window.addEventListener('resize', updateWrapperInitialPosition);

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!isMounted) return;
        updateWrapperInitialPosition();
      });
    }

    // Randomized, organic non-repeating idle motion loops
    const startOrganicFloat = () => {
      if (!isMounted || prefersReducedMotion) return;

      // Independent, continuously randomized wandering for Y (vertical buoyancy)
      const wanderY = () => {
        if (!isMounted) return;
        // Float between -12px and +16px
        const nextY = -12 + Math.random() * 28;
        const dur = 2.4 + Math.random() * 1.8; // 2.4s to 4.2s
        gsap.to(idleState, {
          y: nextY,
          duration: dur,
          ease: 'sine.inOut',
          onUpdate: updateTransforms,
          onComplete: wanderY,
        });
      };

      // Independent, continuously randomized wandering for X (subtle horizontal drift)
      const wanderX = () => {
        if (!isMounted) return;
        // Subtle drift between -5px and +5px
        const nextX = -5 + Math.random() * 10;
        const dur = 3.0 + Math.random() * 2.0; // 3.0s to 5.0s
        gsap.to(idleState, {
          x: nextX,
          duration: dur,
          ease: 'sine.inOut',
          onUpdate: updateTransforms,
          onComplete: wanderX,
        });
      };

      // Independent, continuously randomized wandering for rotation (organic tilt)
      const wanderRot = () => {
        if (!isMounted) return;
        // Restrained rotational tilt between -2.6deg and +2.6deg
        const nextRot = -2.6 + Math.random() * 5.2;
        const dur = 3.2 + Math.random() * 2.0; // 3.2s to 5.2s
        gsap.to(idleState, {
          rot: nextRot,
          duration: dur,
          ease: 'sine.inOut',
          onUpdate: updateTransforms,
          onComplete: wanderRot,
        });
      };

      wanderY();
      wanderX();
      wanderRot();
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
        setIsEntranceComplete(true);
        isKineticActiveRef.current = true;
        onEntranceComplete?.();
        return;
      }

      // Set initial pre-animation states for Queen & mask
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
          setIsEntranceComplete(true);
          onEntranceComplete?.();

          // Transition seamlessly into organic randomized idle floating
          startOrganicFloat();

          if (!isTouch) {
            window.addEventListener('pointermove', handlePointerMove, { passive: true });
            document.documentElement.addEventListener('pointerleave', handlePointerLeave);
            gsap.ticker.add(tickerFn);
          }
        },
      });

      // 0.0s: Chess Queen rising smoothly from below with controlled ease-out
      tl.to(
        queenImgRef.current,
        {
          y: 0,
          scale: 1.0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
        },
        0.0
      );

      // 0.45s: Outline interaction reveal
      tl.to(
        maskContainerRef.current,
        {
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
        },
        0.45
      );

      // 0.75s: Trigger activation of random typographic interruptions
      tl.call(
        () => {
          startKineticStreams();
        },
        [],
        0.75
      );

      // Share timeline with parent Hero (for nav synchronization)
      onTimelineReady?.(tl);

      tlRef.current = tl;

      // Handle immediate playback if loader already completed
      if (loaderCompleteRef.current) {
        tl.play();
      } else if (loaderCompleteRef.current === undefined) {
        // Fallback polling only if loaderComplete prop is not explicitly passed
        const checkAndPlay = () => {
          const loader = document.querySelector('.fixed.inset-0.z-50');
          if (!loader) {
            tl.play();
          } else {
            rafId = requestAnimationFrame(checkAndPlay);
          }
        };
        rafId = requestAnimationFrame(checkAndPlay);
      }
    }, containerRef);

    return () => {
      isMounted = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      timeouts.forEach((id) => clearTimeout(id));
      gsap.killTweensOf(idleState);
      window.removeEventListener('resize', updateWrapperInitialPosition);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      gsap.ticker.remove(tickerFn);
      ctx.revert();
    };
  }, [onTimelineReady, onEntranceComplete, registerQueenRefs, setIsEntranceComplete]);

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

        return (
          <div
            key={lineIndex}
            className={`w-full flex flex-wrap items-baseline gap-x-[0.16em] tracking-tight leading-[0.82] ${
              isLine1 ? 'justify-start text-left' : 'justify-end text-right'
            }`}
          >
            {line.words.map((word, wordIndex) => {
              const isAmpersand = !isLine1 && wordIndex === 0;

              return (
                <span key={wordIndex} className="contents">
                  <span
                    className={`items-baseline whitespace-nowrap ${
                      isAmpersand
                        ? 'basis-full md:basis-auto flex justify-center md:inline-flex'
                        : 'inline-flex'
                    }`}
                  >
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

                  {/* Line 1: Break between DIGITAL and DESIGNER below 1750px */}
                  {isLine1 && wordIndex === 0 && (
                    <span
                      className="basis-full h-0 min-[1750px]:hidden pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  {/* Line 2: Break between & and CREATIVE only on mobile (< 768px) */}
                  {!isLine1 && wordIndex === 0 && (
                    <span
                      className="basis-full h-0 md:hidden pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  {/* Line 2: Break between CREATIVE and DEVELOPER below 1750px */}
                  {!isLine1 && wordIndex === 1 && (
                    <span
                      className="basis-full h-0 min-[1750px]:hidden pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                </span>
              );
            })}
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
      {/* LAYER 2 & 3: Co-located 3D Queen (z-20) and Outlined Masked Text (z-30)   */}
      {/* Positioned directly in the Queen frame for 100% exact alignment on all screens */}
      {/* ========================================================================= */}
      <div
        ref={queenWrapperRef}
        className="fixed inset-0 pointer-events-none select-none z-20 flex items-center justify-center overflow-visible will-change-transform"
        aria-hidden="true"
      >
        <Queen3DCanvas
          ref={queenImgRef}
          className="hero-queen-canvas select-none pointer-events-none will-change-transform"
        >
          {/* LAYER 3: Outlined Headline Typography Masked by Queen Silhouette (Top, z-30) */}
          <div
            ref={maskContainerRef}
            className="absolute inset-0 pointer-events-none select-none z-30 overflow-hidden"
            style={{
              WebkitMaskImage: 'url(/queen.png)',
              WebkitMaskPosition: 'center center',
              WebkitMaskSize: '100% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskImage: 'url(/queen.png)',
              maskPosition: 'center center',
              maskSize: '100% 100%',
              maskRepeat: 'no-repeat',
            }}
          >
            <div
              ref={outlineTextRef}
              className="absolute left-1/2 top-1/2 pointer-events-none select-none will-change-transform"
              style={{
                width: containerRef.current ? `${containerRef.current.clientWidth}px` : '90vw',
                transform: 'translate(-50%, -50%)',
              }}
            >
              {renderRows(true)}
            </div>
          </div>
        </Queen3DCanvas>
      </div>
    </div>
  );
}
