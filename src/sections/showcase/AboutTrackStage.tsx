import type React from 'react';
import { INSTRUMENT_BOLD_STYLE, SPACE_GROTESK_STYLE } from '@/data/showcaseData';

interface AboutTrackStageProps {
  aboutGhostRef: React.RefObject<HTMLDivElement | null>;
  aboutTrackRef: React.RefObject<HTMLDivElement | null>;
  aboutBlockRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  sigPathRefs: React.MutableRefObject<(SVGPathElement | null)[]>;
  sigPaths: string[];
  sigViewBoxWidth: number;
  sigHeight: number;
}

/**
 * 7-beat side-scrolling About track with background ghost parallax and scrubbed Lastoria SVG signature.
 */
export default function AboutTrackStage({
  aboutGhostRef,
  aboutTrackRef,
  aboutBlockRefs,
  sigPathRefs,
  sigPaths,
  sigViewBoxWidth,
  sigHeight,
}: AboutTrackStageProps) {
  return (
    <>
      {/* 4a. Deep Ghost Parallax Layer Behind About (z-10, ~0.4x speed) */}
      <div
        ref={aboutGhostRef}
        className="w-max absolute inset-y-0 left-0 z-10 flex items-center pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <span
          className="text-[24vw] sm:text-[18vw] leading-none uppercase whitespace-nowrap text-[#090909]/[0.12] tracking-tighter pr-[10vw]"
          style={SPACE_GROTESK_STYLE}
        >
          ADITYA SHARMA &nbsp; DESIGN &amp; CODE
        </span>
      </div>

      {/* 4b. Side-Scrolling Full-Viewport About Track (z-30) */}
      <div
        id="about"
        ref={aboutTrackRef}
        className="absolute inset-y-0 left-0 z-30 flex items-stretch gap-[22vw] sm:gap-[24vw] pl-[105vw] pr-[10vw] sm:pr-[14vw] pointer-events-none will-change-transform"
      >
        {/* Beat 1: Full-Height Takeover — Top-Anchored About + Bottom-Anchored Role */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[0] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[78vw] flex flex-col justify-between pt-[13vh] pb-[12vh] will-change-transform"
        >
          <h2
            className="text-[clamp(5.5rem,17vw,15rem)] leading-[0.82] tracking-[-0.03em] text-white whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            About
          </h2>
          <p
            className="self-end text-right text-[clamp(2.2rem,5.4vw,5.2rem)] leading-[0.94] uppercase text-[#090909]"
            style={SPACE_GROTESK_STYLE}
          >
            DESIGNER &amp; <br />
            CREATIVE DEVELOPER.
          </p>
        </div>

        {/* Beat 2: Full-Screen Diagonal Typography Takeover */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[1] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[78vw] flex flex-col justify-between py-[13vh] will-change-transform"
        >
          <span
            className="text-[clamp(3rem,8.5vw,8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            SHARP
          </span>
          <span
            className="self-center text-[clamp(3.6rem,11.5vw,11rem)] leading-[0.85] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            TYPOGRAPHY
          </span>
          <span
            className="self-end text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            MEETS LIVE CODE.
          </span>
        </div>

        {/* Beat 3: Code That Paints Light & Depth */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[2] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[76vw] flex flex-col justify-between py-[14vh] will-change-transform"
        >
          <span
            className="self-start text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            CODE THAT{' '}
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              PAINTS
            </span>
          </span>
          <span
            className="self-end text-[clamp(3.2rem,9.8vw,9.2rem)] leading-[0.86] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            LIGHT &amp; DEPTH.
          </span>
        </div>

        {/* Beat 4: Staggered Upper-Left / Lower-Right Screen Split */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[3] = el;
          }}
          className="shrink-0 h-full w-[88vw] sm:w-[78vw] flex flex-col justify-center gap-[12vh] will-change-transform"
        >
          <p
            className="self-start text-[clamp(2.6rem,7.6vw,7.2rem)] leading-[0.9] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            CRAFTED WITH{' '}
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              PURPOSE
            </span>
            .
          </p>
          <p
            className="self-end text-[clamp(2.6rem,7.6vw,7.2rem)] leading-[0.9] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            DRIVEN BY{' '}
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              DETAIL
            </span>
            .
          </p>
        </div>

        {/* Beat 5: Full-Screen Sweeping Takeover */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[4] = el;
          }}
          className="shrink-0 h-full w-[86vw] sm:w-[74vw] flex flex-col justify-between py-[14vh] will-change-transform"
        >
          <span
            className="self-start text-[clamp(2.8rem,8.5vw,8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            MOTION THAT
          </span>
          <span
            className="self-end text-[clamp(4rem,13vw,12rem)] leading-[0.82] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            FEELS
          </span>
          <span
            className="self-start text-[clamp(2.8rem,8.5vw,8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            NATURAL.
          </span>
        </div>

        {/* Beat 6: Built to Feel Effortless */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[5] = el;
          }}
          className="shrink-0 h-full w-[86vw] sm:w-[74vw] flex flex-col justify-between py-[15vh] will-change-transform"
        >
          <span
            className="self-end text-[clamp(2.8rem,8.2vw,7.8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            BUILT TO FEEL
          </span>
          <span
            className="self-start text-[clamp(3.8rem,12vw,11.2rem)] leading-[0.84] uppercase text-[#090909] whitespace-nowrap"
            style={INSTRUMENT_BOLD_STYLE}
          >
            EFFORTLESS.
          </span>
        </div>

        {/* Beat 7 (Final Stop): Centered Full-Viewport Takeover + Live Signature */}
        <div
          ref={(el) => {
            aboutBlockRefs.current[6] = el;
          }}
          className="shrink-0 h-full w-[90vw] sm:w-[82vw] max-w-[1160px] flex flex-col justify-center items-center text-center gap-4 sm:gap-6 will-change-transform"
        >
          <span
            className="text-[clamp(2.5rem,7.2vw,6.8rem)] leading-[0.88] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            SIMPLE IDEAS.
          </span>
          <span
            className="text-[clamp(2.5rem,7.2vw,6.8rem)] leading-[0.86] uppercase text-white whitespace-nowrap"
            style={SPACE_GROTESK_STYLE}
          >
            <span className="text-[#090909]" style={INSTRUMENT_BOLD_STYLE}>
              UNFORGETTABLE
            </span>{' '}
            EXECUTION.
          </span>

          <div className="w-[260px] sm:w-[340px] md:w-[400px] pt-6 sm:pt-8">
            <svg
              viewBox={`0 0 ${sigViewBoxWidth} ${sigHeight}`}
              className="w-full h-auto overflow-visible"
              fill="none"
            >
              {sigPaths.map((d, i) => (
                <path
                  key={i}
                  ref={(el) => {
                    sigPathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="#090909"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="#090909"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
