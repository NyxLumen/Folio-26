import { lazy, Suspense, useRef, useState } from 'react';
import Hero from '@/sections/Hero';
import { useSharedQueen } from '@/context/SharedQueenContext';
import TopographicShaderBackground from '@/components/ui/TopographicShaderBackground';
import type { WorkCardItem } from '@/components/ui/WorkDetailModal';
import ContactSection, { type ContactSectionRefs } from '@/sections/ContactSection';

const WorkDetailModal = lazy(() => import('@/components/ui/WorkDetailModal'));
import MarqueeStage from '@/sections/showcase/MarqueeStage';
import ManifestoStage from '@/sections/showcase/ManifestoStage';
import AboutTrackStage from '@/sections/showcase/AboutTrackStage';
import SelectedWorkStage from '@/sections/showcase/SelectedWorkStage';
import OtherWorksStage from '@/sections/showcase/OtherWorksStage';
import { useSignaturePaths } from '@/hooks/useSignaturePaths';
import { useFilmstripHover } from '@/hooks/useFilmstripHover';
import { useShowcaseTimeline } from '@/hooks/useShowcaseTimeline';

interface HeroShowcaseTransitionProps {
  loaderComplete?: boolean;
}

export default function HeroShowcaseTransition({ loaderComplete }: HeroShowcaseTransitionProps) {
  const { queenRefs } = useSharedQueen();
  const sectionRef = useRef<HTMLElement>(null);

  const contactRefsRef = useRef<ContactSectionRefs>({
    stage: null,
    heading: null,
    leftHand: null,
    rightHand: null,
    ctaMeta: null,
    footerBar: null,
  });
  const transitionBgRef = useRef<HTMLDivElement>(null);

  // Marquee tracks
  const marqueeGroupRef = useRef<HTMLDivElement>(null);
  const quote1TrackRef = useRef<HTMLDivElement>(null);
  const quote2TrackRef = useRef<HTMLDivElement>(null);

  // Hero container (unscaled wrapper for 3D Queen)
  const heroCardRef = useRef<HTMLDivElement>(null);

  // Manifesto wipe reveal
  const manifestoRef = useRef<HTMLDivElement>(null);
  const wipeBlockRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const manifestoTextRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Side-scrolling About track + ghost parallax + signature
  const aboutGhostRef = useRef<HTMLDivElement>(null);
  const aboutTrackRef = useRef<HTMLDivElement>(null);
  const aboutBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sigPathRefs = useRef<(SVGPathElement | null)[]>([]);

  // Selected Work
  const workTitleRef = useRef<HTMLDivElement>(null);
  const selectedWrapRef = useRef<HTMLSpanElement>(null);
  const selectedTextRef = useRef<HTMLSpanElement>(null);
  const selectedGapRef = useRef<HTMLSpanElement>(null);
  const workWordWrapRef = useRef<HTMLSpanElement>(null);
  const workWordUpperRef = useRef<HTMLSpanElement>(null);
  const workWordMorphRef = useRef<HTMLSpanElement>(null);
  const workStageRef = useRef<HTMLDivElement>(null);
  const workCardOuterRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const workCardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isWorkActiveRef = useRef(false);

  // Other Works
  const otherWorksStageRef = useRef<HTMLDivElement>(null);
  const otherHeadingRef = useRef<HTMLHeadingElement>(null);
  const otherWordWrapRef = useRef<HTMLSpanElement>(null);
  const otherWordTextRef = useRef<HTMLSpanElement>(null);
  const otherGapRef = useRef<HTMLSpanElement>(null);
  const otherWorksSpanRef = useRef<HTMLSpanElement>(null);
  const otherSubtitleRef = useRef<HTMLDivElement>(null);
  const otherFilmGridRef = useRef<HTMLDivElement>(null);
  const filmRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const filmTrackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isOtherWorksActiveRef = useRef(false);
  const pointerSpeedYRef = useRef(0);

  const [expandedState, setExpandedState] = useState<{
    card: WorkCardItem;
    sourceEl: HTMLElement | null;
  } | null>(null);
  const isExpandedRef = useRef(false);
  isExpandedRef.current = expandedState !== null;
  const alignSelectedWorkRef = useRef<((onAligned: () => void) => void) | null>(null);

  const { sigPaths, sigViewBoxWidth, sigHeight } = useSignaturePaths();

  const {
    hoveredFilmRowRef,
    activeFilmRow,
    handleRowHoverEnter,
    handleRowHoverMove,
    handleRowHoverLeave,
    resetHoverBands,
    cleanupHoverState,
  } = useFilmstripHover(filmRowRefs, pointerSpeedYRef);

  useShowcaseTimeline({
    refs: {
      sectionRef,
      queenRefs,
      contactRefsRef,
      transitionBgRef,
      marqueeGroupRef,
      quote1TrackRef,
      quote2TrackRef,
      heroCardRef,
      manifestoRef,
      wipeBlockRefs,
      manifestoTextRefs,
      aboutGhostRef,
      aboutTrackRef,
      aboutBlockRefs,
      sigPathRefs,
      workTitleRef,
      selectedWrapRef,
      selectedTextRef,
      selectedGapRef,
      workWordWrapRef,
      workWordUpperRef,
      workWordMorphRef,
      workStageRef,
      workCardOuterRefs,
      workCardInnerRefs,
      isWorkActiveRef,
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
      hoveredFilmRowRef,
      isOtherWorksActiveRef,
      pointerSpeedYRef,
      isExpandedRef,
      alignSelectedWorkRef,
    },
    sigPaths,
    resetHoverBands,
    cleanupHoverState,
  });

  const handleSelectCard = (card: WorkCardItem, sourceEl: HTMLElement | null) => {
    setExpandedState({ card, sourceEl });
  };

  const handleSelectSelectedCard = (card: WorkCardItem, sourceEl: HTMLElement | null) => {
    if (alignSelectedWorkRef.current) {
      alignSelectedWorkRef.current(() => setExpandedState({ card, sourceEl }));
    } else {
      setExpandedState({ card, sourceEl });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero-showcase"
      className="relative w-full h-screen h-[100dvh] bg-[#090909] text-foreground overflow-hidden select-none"
      aria-label="Hero and Editorial Showcase"
    >
      {/* 0. Bold Red Topography Backdrop (z-0, hidden at scrollY=0) */}
      <div
        ref={transitionBgRef}
        className="absolute inset-0 z-0 pointer-events-none bg-[#C20E2D]"
        aria-hidden="true"
      >
        <TopographicShaderBackground id="transition-topo-bg" variant="crimson" />
      </div>

      {/* 1. Autonomous Velocity-Boosted Dual Marquee Quotes (z-10) */}
      <MarqueeStage
        marqueeGroupRef={marqueeGroupRef}
        quote1TrackRef={quote1TrackRef}
        quote2TrackRef={quote2TrackRef}
      />

      {/* 2. Hero & Card Stage (z-20) */}
      <div
        ref={heroCardRef}
        className="absolute inset-0 z-20 w-full h-full overflow-visible will-change-transform"
      >
        <Hero loaderComplete={loaderComplete} hideNav />
      </div>

      {/* 3. Manifesto Stage (z-30) */}
      <ManifestoStage
        manifestoRef={manifestoRef}
        manifestoTextRefs={manifestoTextRefs}
        wipeBlockRefs={wipeBlockRefs}
      />

      {/* 4. Deep Ghost Parallax & Side-Scrolling About Track */}
      <AboutTrackStage
        aboutGhostRef={aboutGhostRef}
        aboutTrackRef={aboutTrackRef}
        aboutBlockRefs={aboutBlockRefs}
        sigPathRefs={sigPathRefs}
        sigPaths={sigPaths}
        sigViewBoxWidth={sigViewBoxWidth}
        sigHeight={sigHeight}
      />

      {/* 5. Selected Work Stage */}
      <SelectedWorkStage
        workStageRef={workStageRef}
        workTitleRef={workTitleRef}
        selectedWrapRef={selectedWrapRef}
        selectedTextRef={selectedTextRef}
        selectedGapRef={selectedGapRef}
        workWordWrapRef={workWordWrapRef}
        workWordUpperRef={workWordUpperRef}
        workWordMorphRef={workWordMorphRef}
        workCardOuterRefs={workCardOuterRefs}
        workCardInnerRefs={workCardInnerRefs}
        onSelectCard={handleSelectSelectedCard}
      />

      {/* 5b. Other Works Filmstrips */}
      <OtherWorksStage
        otherWorksStageRef={otherWorksStageRef}
        otherHeadingRef={otherHeadingRef}
        otherWordWrapRef={otherWordWrapRef}
        otherWordTextRef={otherWordTextRef}
        otherGapRef={otherGapRef}
        otherWorksSpanRef={otherWorksSpanRef}
        otherSubtitleRef={otherSubtitleRef}
        otherFilmGridRef={otherFilmGridRef}
        filmRowRefs={filmRowRefs}
        filmTrackRefs={filmTrackRefs}
        activeFilmRow={activeFilmRow}
        onRowHoverEnter={handleRowHoverEnter}
        onRowHoverMove={handleRowHoverMove}
        onRowHoverLeave={handleRowHoverLeave}
        onSelectCard={handleSelectCard}
      />

      {/* 5c. Obsidian Island Eat Transition Into Black Contact State */}
      <div
        className="pointer-events-none absolute inset-0 z-[35] overflow-hidden"
        aria-hidden="true"
      >
        <TopographicShaderBackground id="contact-eat-bg" variant="obsidian-dissolve" />
      </div>

      {/* 5d. Contact CTA Directly Over Obsidian Island Dissolve (z-[38]) */}
      <ContactSection contactRefs={contactRefsRef} />

      {/* 6. Physically Expanded Case Study / Quick-View Specimen (FLIP) */}
      {expandedState && (
        <Suspense fallback={null}>
          <WorkDetailModal
            card={expandedState.card}
            sourceEl={expandedState.sourceEl}
            onClosed={() => setExpandedState(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
