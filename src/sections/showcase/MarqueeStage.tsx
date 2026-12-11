import type React from 'react';
import {
  INSTRUMENT_BOLD_STYLE,
  QUOTE_LINE_1,
  QUOTE_LINE_2,
  SPACE_GROTESK_STYLE,
} from '@/data/showcaseData';

interface MarqueeStageProps {
  marqueeGroupRef: React.RefObject<HTMLDivElement | null>;
  quote1TrackRef: React.RefObject<HTMLDivElement | null>;
  quote2TrackRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Dual velocity-boosted quote marquee tracks sitting behind the shrunk Hero card.
 */
export default function MarqueeStage({
  marqueeGroupRef,
  quote1TrackRef,
  quote2TrackRef,
}: MarqueeStageProps) {
  return (
    <div
      ref={marqueeGroupRef}
      className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-end pb-[10vh] sm:justify-center sm:pb-0 gap-3 sm:gap-7 overflow-hidden will-change-transform"
      aria-hidden="true"
    >
      <div className="w-full overflow-hidden bg-white py-2 sm:py-2.5 flex items-center">
        <div ref={quote1TrackRef} className="flex items-center w-max will-change-transform">
          <span
            className="text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] uppercase whitespace-nowrap text-[#090909] leading-[0.82] translate-y-[0.105em] pr-4"
            style={INSTRUMENT_BOLD_STYLE}
          >
            {QUOTE_LINE_1}
            {QUOTE_LINE_1}
          </span>
          <span
            className="text-[10vw] sm:text-[7.5vw] lg:text-[6.2vw] uppercase whitespace-nowrap text-[#090909] leading-[0.82] translate-y-[0.105em] pr-4"
            style={INSTRUMENT_BOLD_STYLE}
          >
            {QUOTE_LINE_1}
            {QUOTE_LINE_1}
          </span>
        </div>
      </div>

      <div className="w-full overflow-hidden bg-[#090909] py-2 sm:py-2.5 flex items-center">
        <div ref={quote2TrackRef} className="flex items-center w-max will-change-transform">
          <span
            className="text-[9.5vw] sm:text-[7vw] lg:text-[5.6vw] uppercase whitespace-nowrap text-white leading-[0.84] translate-y-[0.085em] pr-4"
            style={SPACE_GROTESK_STYLE}
          >
            {QUOTE_LINE_2}
            {QUOTE_LINE_2}
          </span>
          <span
            className="text-[9.5vw] sm:text-[7vw] lg:text-[5.6vw] uppercase whitespace-nowrap text-white leading-[0.84] translate-y-[0.085em] pr-4"
            style={SPACE_GROTESK_STYLE}
          >
            {QUOTE_LINE_2}
            {QUOTE_LINE_2}
          </span>
        </div>
      </div>
    </div>
  );
}
