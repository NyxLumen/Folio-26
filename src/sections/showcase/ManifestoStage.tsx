import type React from 'react';
import {
  INSTRUMENT_BOLD_STYLE,
  MANIFESTO_LINES,
  SPACE_GROTESK_STYLE,
} from '@/data/showcaseData';

interface ManifestoStageProps {
  manifestoRef: React.RefObject<HTMLDivElement | null>;
  manifestoTextRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  wipeBlockRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
}

/**
 * Obsidian wipe-bar revealed Manifesto statement stage.
 */
export default function ManifestoStage({
  manifestoRef,
  manifestoTextRefs,
  wipeBlockRefs,
}: ManifestoStageProps) {
  return (
    <div
      ref={manifestoRef}
      className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center px-3 sm:px-6 md:px-10 will-change-transform"
    >
      <div className="w-[95vw] max-w-[1700px] flex flex-col items-center text-center gap-0.5 sm:gap-1">
        {MANIFESTO_LINES.map((line, lineIdx) => (
          <div key={lineIdx} className="relative inline-block overflow-hidden py-0.5 px-2">
            <span
              ref={(el) => {
                manifestoTextRefs.current[lineIdx] = el;
              }}
              className="block text-[min(9vw,6.8dvh)] sm:text-[min(7.6vw,7.4dvh)] md:text-[min(6.6vw,8dvh)] lg:text-[6.1vw] xl:text-[5.8vw] leading-[0.98] uppercase"
            >
              {line.parts.map((part, pIdx) => (
                <span
                  key={pIdx}
                  className={part.serif ? 'text-[#090909]' : 'text-white'}
                  style={part.serif ? INSTRUMENT_BOLD_STYLE : SPACE_GROTESK_STYLE}
                >
                  {part.text}
                </span>
              ))}
            </span>

            <span
              ref={(el) => {
                wipeBlockRefs.current[lineIdx] = el;
              }}
              className="absolute inset-0 bg-[#090909] pointer-events-none will-change-transform"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
