import type React from 'react';
import type { WorkCardItem } from '@/data/works/types';
import { FILMSTRIP_ROWS, INSTRUMENT_BOLD_STYLE } from '@/data/showcaseData';
import WorkMedia from '@/components/ui/WorkMedia';

interface OtherWorksStageProps {
  otherWorksStageRef: React.RefObject<HTMLDivElement | null>;
  otherHeadingRef: React.RefObject<HTMLHeadingElement | null>;
  otherWordWrapRef: React.RefObject<HTMLSpanElement | null>;
  otherWordTextRef: React.RefObject<HTMLSpanElement | null>;
  otherGapRef: React.RefObject<HTMLSpanElement | null>;
  otherWorksSpanRef: React.RefObject<HTMLSpanElement | null>;
  otherSubtitleRef: React.RefObject<HTMLDivElement | null>;
  otherFilmGridRef: React.RefObject<HTMLDivElement | null>;
  filmRowRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  filmTrackRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  activeFilmRow: number | null;
  onRowHoverEnter: (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => void;
  onRowHoverMove: (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => void;
  onRowHoverLeave: (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => void;
  onSelectCard: (card: WorkCardItem, sourceEl: HTMLElement | null) => void;
}

/**
 * Other Works counter-scrolling velocity filmstrips on the white topography shader.
 */
export default function OtherWorksStage({
  otherWorksStageRef,
  otherHeadingRef,
  otherWordWrapRef,
  otherWordTextRef,
  otherGapRef,
  otherWorksSpanRef,
  otherSubtitleRef,
  otherFilmGridRef,
  filmRowRefs,
  filmTrackRefs,
  activeFilmRow,
  onRowHoverEnter,
  onRowHoverMove,
  onRowHoverLeave,
  onSelectCard,
}: OtherWorksStageProps) {
  return (
    <div
      id="other-works"
      ref={otherWorksStageRef}
      className="absolute inset-0 z-30 flex flex-col justify-center gap-6 sm:gap-14 md:gap-16 [@media(max-height:560px)]:gap-3 overflow-hidden pt-16 pb-6 [@media(max-height:560px)]:pt-14 [@media(max-height:560px)]:pb-3"
      aria-label="Other Works and Experiments"
    >
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-12 md:px-16 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
        <h2
          ref={otherHeadingRef}
          className="inline-flex items-baseline whitespace-nowrap uppercase text-[clamp(2.5rem,6.6vw,6.25rem)] sm:text-[clamp(3.1rem,6.6vw,6.25rem)] [@media(max-height:560px)]:text-[2.1rem] leading-[0.9] tracking-[-0.02em] text-[#090909]"
          style={INSTRUMENT_BOLD_STYLE}
        >
          <span
            ref={otherWordWrapRef}
            className="inline-flex justify-start overflow-hidden whitespace-nowrap align-baseline"
          >
            <span ref={otherWordTextRef} className="inline-block">
              Other
            </span>
          </span>
          <span
            ref={otherGapRef}
            aria-hidden="true"
            className="inline-block overflow-hidden whitespace-nowrap align-baseline"
          >
            &nbsp;
          </span>
          <span ref={otherWorksSpanRef} className="inline-block">
            Works
          </span>
        </h2>
        <div
          ref={otherSubtitleRef}
          className="flex flex-col sm:items-end sm:text-right gap-2"
        >
          <span className="block w-8 h-[2px] bg-[#F00038]" aria-hidden="true" />
          <p
            className="text-sm sm:text-base leading-snug text-[#27272B] max-w-[36ch]"
            style={{ fontFamily: "'Geist', sans-serif" }}
          >
            Motion studies, shader tests, and creative detours. Select any frame to inspect.
          </p>
        </div>
      </div>

      <div
        ref={otherFilmGridRef}
        className="flex flex-col select-none will-change-transform"
      >
        {FILMSTRIP_ROWS.map((row, rowIdx) => {
          if (row.items.length === 0) return null;
          const isRowActive = activeFilmRow === rowIdx;
          const trackItems =
            row.items.length === 1
              ? [row.items[0], row.items[0], row.items[0], row.items[0]]
              : row.items.length === 2
                ? [...row.items, ...row.items]
                : row.items;
          return (
            <div
              key={rowIdx}
              ref={(el) => {
                filmRowRefs.current[rowIdx] = el;
              }}
              className={`w-full overflow-hidden py-3 sm:py-5 [@media(max-height:560px)]:py-2 border-t last:border-b bg-transparent transition-[border-color] duration-200 ease-out will-change-[clip-path] ${
                isRowActive ? 'border-white/15' : 'border-[#090909]/14'
              }`}
              onMouseEnter={(e) => onRowHoverEnter(rowIdx, e)}
              onMouseMove={(e) => onRowHoverMove(rowIdx, e)}
              onMouseLeave={(e) => onRowHoverLeave(rowIdx, e)}
            >
              <div
                ref={(el) => {
                  filmTrackRefs.current[rowIdx] = el;
                }}
                className="flex w-max will-change-transform"
              >
                {(['a', 'b'] as const).map((copyKey) => (
                  <div
                    key={copyKey}
                    className="flex items-center shrink-0 gap-8 sm:gap-12 pr-8 sm:pr-12"
                  >
                    {trackItems.map((item, itemIdx) => (
                      <button
                        key={`${copyKey}-${item.id}-${itemIdx}`}
                        type="button"
                        onClick={(e) => {
                          const mediaEl = e.currentTarget.querySelector(
                            '[data-film-media]'
                          ) as HTMLElement | null;
                          onSelectCard(item, mediaEl || e.currentTarget);
                        }}
                        className="group/item flex items-center gap-5 sm:gap-8 cursor-pointer focus:outline-none text-left"
                      >
                        <span
                          className={`text-[clamp(1.35rem,3.4vw,3.1rem)] sm:text-[clamp(1.5rem,3.4vw,3.1rem)] [@media(max-height:560px)]:text-[1.2rem] leading-none uppercase whitespace-nowrap transition-colors ${
                            isRowActive
                              ? 'text-white duration-180 group-hover/item:!text-[#F00038]'
                              : 'text-[#090909] duration-140'
                          }`}
                          style={{ fontFamily: "'Nohemi', sans-serif", fontWeight: 400 }}
                        >
                          {item.title}
                        </span>

                        <div
                          data-film-media
                          className="w-[132px] sm:w-[195px] md:w-[235px] [@media(max-height:560px)]:w-[110px] aspect-[16/9] shrink-0 overflow-hidden shadow-[0_12px_32px_rgba(9,9,9,0.14)] transition-transform duration-200 group-hover/item:scale-[1.04]"
                        >
                          <WorkMedia
                            media={item.cover}
                            fallbackGradient={item.accentGradient}
                            altFallback={item.title}
                            showGrid={false}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
