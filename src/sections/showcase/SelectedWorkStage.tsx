import type React from 'react';
import FloatingWorkCard from '@/components/ui/FloatingWorkCard';
import type { WorkCardItem } from '@/components/ui/WorkDetailModal';
import { INSTRUMENT_BOLD_STYLE, SELECTED_WORK_CARDS } from '@/data/showcaseData';

interface SelectedWorkStageProps {
  workStageRef: React.RefObject<HTMLDivElement | null>;
  workTitleRef: React.RefObject<HTMLDivElement | null>;
  selectedWrapRef: React.RefObject<HTMLSpanElement | null>;
  selectedTextRef: React.RefObject<HTMLSpanElement | null>;
  selectedGapRef: React.RefObject<HTMLSpanElement | null>;
  workWordWrapRef: React.RefObject<HTMLSpanElement | null>;
  workWordUpperRef: React.RefObject<HTMLSpanElement | null>;
  workWordMorphRef: React.RefObject<HTMLSpanElement | null>;
  workCardOuterRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  workCardInnerRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  onSelectCard: (card: WorkCardItem, sourceEl: HTMLElement | null) => void;
}

/**
 * Selected Work stage with centered morphing heading and 6 floating horizontal project cards.
 */
export default function SelectedWorkStage({
  workStageRef,
  workTitleRef,
  selectedWrapRef,
  selectedTextRef,
  selectedGapRef,
  workWordWrapRef,
  workWordUpperRef,
  workWordMorphRef,
  workCardOuterRefs,
  workCardInnerRefs,
  onSelectCard,
}: SelectedWorkStageProps) {
  return (
    <div
      id="work"
      ref={workStageRef}
      className="absolute inset-0 z-30 overflow-hidden"
      aria-label="Selected Work"
    >
      {/* Centered Editorial Title behind the floating cards */}
      <div
        ref={workTitleRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center pointer-events-none px-4"
      >
        <h2
          className="inline-flex items-baseline justify-center max-w-full text-[clamp(2.1rem,10.5vw,7.8rem)] sm:text-[clamp(2.8rem,8.2vw,7.8rem)] leading-[0.9] uppercase tracking-[-0.02em]"
          style={INSTRUMENT_BOLD_STYLE}
        >
          <span
            ref={selectedWrapRef}
            className="inline-flex justify-start overflow-hidden whitespace-nowrap align-baseline"
          >
            <span ref={selectedTextRef} className="inline-block text-[#090909]">
              SELECTED
            </span>
          </span>
          <span
            ref={selectedGapRef}
            aria-hidden="true"
            className="inline-block overflow-hidden whitespace-nowrap align-baseline"
          >
            &nbsp;
          </span>
          <span
            ref={workWordWrapRef}
            className="relative inline-flex items-baseline justify-center will-change-transform"
          >
            <span ref={workWordUpperRef} className="inline-block text-[#C20E2D]">
              WORK
            </span>
            <span
              ref={workWordMorphRef}
              className="inline-block text-[#090909] uppercase leading-[0.9] whitespace-nowrap absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ ...INSTRUMENT_BOLD_STYLE, opacity: 0 }}
            >
              Works
            </span>
          </span>
        </h2>
      </div>

      {/* Varied-Ratio Floating Media-Only Horizontal Cards */}
      <div className="relative z-20 w-full h-full">
        {SELECTED_WORK_CARDS.map((card, idx) => (
          <button
            key={card.id}
            ref={(el) => {
              workCardOuterRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelectCard(card, workCardInnerRefs.current[idx])}
            aria-label={`Inspect ${card.title}`}
            className={`absolute ${card.positionClass} [@media(max-height:540px)]:max-w-[160px] cursor-pointer focus:outline-none will-change-transform group`}
          >
            <FloatingWorkCard
              card={card}
              innerRef={(el) => {
                workCardInnerRefs.current[idx] = el;
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
