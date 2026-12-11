import { useEffect } from 'react';
import type React from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import type { SharedQueenRefs } from '@/context/SharedQueenContext';
import type { ContactSectionRefs } from '@/sections/ContactSection';
import {
  CARD_FLY_OUT_TARGETS,
  FILMSTRIP_ROWS,
  MANIFESTO_LINES,
  SELECTED_WORK_CARDS,
} from '@/data/showcaseData';

export interface ShowcaseTimelineRefs {
  sectionRef: React.RefObject<HTMLElement | null>;
  queenRefs: React.MutableRefObject<SharedQueenRefs>;
  contactRefsRef: React.MutableRefObject<ContactSectionRefs>;
  transitionBgRef: React.RefObject<HTMLDivElement | null>;
  marqueeGroupRef: React.RefObject<HTMLDivElement | null>;
  quote1TrackRef: React.RefObject<HTMLDivElement | null>;
  quote2TrackRef: React.RefObject<HTMLDivElement | null>;
  heroCardRef: React.RefObject<HTMLDivElement | null>;
  manifestoRef: React.RefObject<HTMLDivElement | null>;
  wipeBlockRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  manifestoTextRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  aboutGhostRef: React.RefObject<HTMLDivElement | null>;
  aboutTrackRef: React.RefObject<HTMLDivElement | null>;
  aboutBlockRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  sigPathRefs: React.MutableRefObject<(SVGPathElement | null)[]>;
  workTitleRef: React.RefObject<HTMLDivElement | null>;
  selectedWrapRef: React.RefObject<HTMLSpanElement | null>;
  selectedTextRef: React.RefObject<HTMLSpanElement | null>;
  selectedGapRef: React.RefObject<HTMLSpanElement | null>;
  workWordWrapRef: React.RefObject<HTMLSpanElement | null>;
  workWordUpperRef: React.RefObject<HTMLSpanElement | null>;
  workWordMorphRef: React.RefObject<HTMLSpanElement | null>;
  workStageRef: React.RefObject<HTMLDivElement | null>;
  workCardOuterRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  workCardInnerRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  isWorkActiveRef: React.MutableRefObject<boolean>;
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
  hoveredFilmRowRef: React.MutableRefObject<number | null>;
  isOtherWorksActiveRef: React.MutableRefObject<boolean>;
  pointerSpeedYRef: React.MutableRefObject<number>;
  isExpandedRef: React.MutableRefObject<boolean>;
  alignSelectedWorkRef: React.MutableRefObject<((onAligned: () => void) => void) | null>;
}

interface UseShowcaseTimelineOptions {
  refs: ShowcaseTimelineRefs;
  sigPaths: string[];
  resetHoverBands: () => void;
  cleanupHoverState: () => void;
}

/**
 * Drives the continuous gsap.ticker physics (marquees, card buoyancy, filmstrips)
 * and the unified pinned ScrollTrigger timeline across all 6 showcase stages.
 */
export function useShowcaseTimeline({
  refs,
  sigPaths,
  resetHoverBands,
  cleanupHoverState,
}: UseShowcaseTimelineOptions) {
  const {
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
  } = refs;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const getIsMobile = () => window.innerWidth < 640;
    const getCardScale = () =>
      window.innerWidth < 640 ? 0.54 : window.innerWidth < 1024 ? 0.44 : 0.34;
    const getQueenTargetScale = () => (window.innerWidth < 640 ? 0.86 : 0.84);
    const heroTopoBg = document.getElementById('hero-topo-bg');
    const heroSolidWrap = document.getElementById('hero-solid-wrap');

    // Continuous marquee + velocity skew + per-card Selected Work + Other Works filmstrips
    let pos1 = -50;
    let pos2 = 0;
    const filmPositions = [-50, 0, -50];
    let scrollBoost = 0;
    let targetSkew = 0;
    let currentSkew = 0;
    let floatTime = 0;
    let pointerActive = false;
    let lastPointerTime = performance.now();
    const pointerClient = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    const perCardMotion = SELECTED_WORK_CARDS.map(() => ({
      rx: 0,
      ry: 0,
      px: 0,
      py: 0,
      gx: 50,
      gy: 50,
    }));

    const onWorkPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || getIsMobile()) return;
      const now = performance.now();
      const dtMs = Math.max(now - lastPointerTime, 4);
      const instSpeedY = Math.abs(e.clientY - pointerClient.y) / dtMs;
      pointerSpeedYRef.current = pointerSpeedYRef.current * 0.4 + instSpeedY * 0.6;
      lastPointerTime = now;
      pointerActive = true;
      pointerClient.x = e.clientX;
      pointerClient.y = e.clientY;
    };
    const onWorkPointerLeave = () => {
      pointerActive = false;
    };
    window.addEventListener('pointermove', onWorkPointerMove, { passive: true });
    document.addEventListener('pointerleave', onWorkPointerLeave, { passive: true });

    const tickMotion = (_time: number, deltaMs: number) => {
      const dt = Math.min(deltaMs, 50) * 0.06;
      const baseSpeed1 = 0.032;
      const baseSpeed2 = 0.038;

      const totalSpeed1 = baseSpeed1 + scrollBoost * 0.06;
      const totalSpeed2 = baseSpeed2 + scrollBoost * 0.07;

      pos1 += totalSpeed1 * dt;
      pos2 -= totalSpeed2 * dt;

      if (pos1 > 0) pos1 -= 50;
      if (pos1 < -50) pos1 += 50;
      if (pos2 < -50) pos2 += 50;
      if (pos2 > 0) pos2 -= 50;

      scrollBoost *= Math.pow(0.91, dt);
      if (Math.abs(scrollBoost) < 0.001) scrollBoost = 0;

      if (quote1TrackRef.current) {
        quote1TrackRef.current.style.transform = `translate3d(${pos1.toFixed(3)}%, 0, 0)`;
      }
      if (quote2TrackRef.current) {
        quote2TrackRef.current.style.transform = `translate3d(${pos2.toFixed(3)}%, 0, 0)`;
      }

      // Smooth damped velocity skew on floating About blocks
      targetSkew *= Math.pow(0.86, dt);
      currentSkew += (targetSkew - currentSkew) * Math.min(1, 0.14 * dt);
      if (Math.abs(currentSkew) > 0.01 || Math.abs(targetSkew) > 0.01) {
        aboutBlockRefs.current.forEach((block) => {
          if (block) {
            block.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
          }
        });
      }

      // Individual per-card cursor follow + organic multi-harmonic idle buoyancy
      if (isWorkActiveRef.current && !isExpandedRef.current) {
        floatTime += 0.024 * dt;
        const maxRange = Math.max(window.innerWidth * 0.48, 420);

        workCardInnerRefs.current.forEach((inner, idx) => {
          const outer = workCardOuterRefs.current[idx];
          if (!inner || !outer) return;

          const depth = SELECTED_WORK_CARDS[idx]?.depth ?? 1;
          const state = perCardMotion[idx];

          let targetRx = 0;
          let targetRy = 0;
          let targetPx = 0;
          let targetPy = 0;
          let targetGx = 50;
          let targetGy = 50;

          if (pointerActive) {
            const rect = outer.getBoundingClientRect();
            const cx = rect.left + rect.width * 0.5;
            const cy = rect.top + rect.height * 0.5;
            const dx = pointerClient.x - cx;
            const dy = pointerClient.y - cy;
            const dist = Math.hypot(dx, dy);
            const proximity = Math.exp(-(dist * dist) / (maxRange * maxRange * 0.65));
            const normX = Math.max(-1, Math.min(1, dx / (rect.width * 1.15)));
            const normY = Math.max(-1, Math.min(1, dy / (rect.height * 1.25)));

            targetRy = normX * 8 * (0.35 + 0.65 * proximity);
            targetRx = -normY * 7 * (0.35 + 0.65 * proximity);
            targetPx = dx * 0.095 * proximity * depth;
            targetPy = dy * 0.095 * proximity * depth;
            targetGx = Math.max(0, Math.min(100, ((pointerClient.x - rect.left) / Math.max(rect.width, 1)) * 100));
            targetGy = Math.max(0, Math.min(100, ((pointerClient.y - rect.top) / Math.max(rect.height, 1)) * 100));
          }

          const lerpAmt = Math.min(1, 0.1 * dt);
          state.rx += (targetRx - state.rx) * lerpAmt;
          state.ry += (targetRy - state.ry) * lerpAmt;
          state.px += (targetPx - state.px) * lerpAmt;
          state.py += (targetPy - state.py) * lerpAmt;
          state.gx += (targetGx - state.gx) * lerpAmt;
          state.gy += (targetGy - state.gy) * lerpAmt;

          const floatAmp = getIsMobile() ? 0.5 : 1;
          const floatY =
            (Math.sin(floatTime * 1.15 + idx * 1.45) * 14 +
              Math.cos(floatTime * 0.65 + idx * 2.1) * 5) *
            floatAmp;
          const floatX = Math.cos(floatTime * 0.85 + idx * 1.2) * 10 * floatAmp;
          const floatRotZ = Math.sin(floatTime * 0.7 + idx * 1.7) * 1.8 * floatAmp;

          inner.style.transform = `perspective(760px) translate3d(${(state.px + floatX).toFixed(2)}px, ${(state.py + floatY).toFixed(2)}px, 0) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg) rotateZ(${floatRotZ.toFixed(2)}deg)`;
          inner.style.setProperty('--gx', `${state.gx.toFixed(1)}%`);
          inner.style.setProperty('--gy', `${state.gy.toFixed(1)}%`);
        });
      }

      // Other Works velocity-boosted counter-scrolling filmstrips
      if (isOtherWorksActiveRef.current && !isExpandedRef.current) {
        FILMSTRIP_ROWS.forEach((row, idx) => {
          const slowFactor = hoveredFilmRowRef.current === idx ? 0.14 : 1;
          const delta =
            (row.speed * row.direction + scrollBoost * 0.045 * row.direction) *
            slowFactor *
            dt;
          filmPositions[idx] += delta;
          if (filmPositions[idx] > 0) filmPositions[idx] -= 50;
          if (filmPositions[idx] < -50) filmPositions[idx] += 50;
          const track = filmTrackRefs.current[idx];
          if (track) {
            track.style.transform = `translate3d(${filmPositions[idx].toFixed(3)}%, 0, 0)`;
          }
        });
      }
    };

    if (!prefersReducedMotion) {
      gsap.ticker.add(tickMotion);
    }

    const WORK_ALIGNED_TIME = 12.12;
    let activeAlignTween: gsap.core.Tween | null = null;
    let activeSettleCall: gsap.core.Tween | null = null;

    const cancelWorkAlign = () => {
      if (activeAlignTween) {
        activeAlignTween.kill();
        activeAlignTween = null;
      }
      if (activeSettleCall) {
        activeSettleCall.kill();
        activeSettleCall = null;
      }
    };
    let navigateHandler: ((e: Event) => void) | null = null;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(manifestoRef.current, { opacity: 1, y: 0 });
        wipeBlockRefs.current.forEach((el) => el && gsap.set(el, { scaleX: 0 }));
        manifestoTextRefs.current.forEach((el) => el && gsap.set(el, { opacity: 1 }));
        const cRefs = contactRefsRef.current;
        if (cRefs.stage) cRefs.stage.style.pointerEvents = 'auto';
        gsap.set([cRefs.heading, cRefs.ctaMeta, cRefs.footerBar].filter(Boolean), {
          opacity: 1,
          xPercent: 0,
          yPercent: 0,
          y: 0,
          scale: 1,
        });
        if (cRefs.leftHand) gsap.set(cRefs.leftHand, { opacity: 1, xPercent: 0, yPercent: 0, rotate: 0 });
        if (cRefs.rightHand) gsap.set(cRefs.rightHand, { opacity: 1, xPercent: 0, yPercent: 0, rotate: 0 });
        return;
      }

      // Initial states (cardScale & queenTargetScale resolved dynamically for viewport resizes)
      gsap.set(transitionBgRef.current, { opacity: 0 });
      gsap.set(marqueeGroupRef.current, { opacity: 0 });
      gsap.set(manifestoRef.current, { opacity: 1, y: '100vh' });
      gsap.set(aboutGhostRef.current, { opacity: 0, x: () => window.innerWidth * 0.25 });
      gsap.set(workTitleRef.current, { opacity: 0, scale: 0.92 });
      gsap.set(workWordWrapRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: 'center center',
      });
      gsap.set(selectedGapRef.current, {
        width: () =>
          selectedWrapRef.current
            ? (parseFloat(getComputedStyle(selectedWrapRef.current).fontSize) || 64) * 0.23
            : 14,
      });
      gsap.set(workWordUpperRef.current, { opacity: 1, color: '#C20E2D', scaleY: 1 });
      gsap.set(workWordMorphRef.current, { opacity: 0, scaleY: 1 });
      gsap.set(workStageRef.current, { pointerEvents: 'none' });
      workCardOuterRefs.current.forEach((card, idx) => {
        const from = SELECTED_WORK_CARDS[idx]?.entryFrom ?? { x: '55vw', y: '0vh' };
        if (card) gsap.set(card, { x: from.x, y: from.y, scale: 1, rotation: 0, opacity: 0 });
      });
      gsap.set(otherWorksStageRef.current, { y: '0vh', opacity: 1, pointerEvents: 'none' });
      gsap.set(otherWorksSpanRef.current, { opacity: 0 });
      gsap.set(otherWordWrapRef.current, { width: 0 });
      gsap.set(otherGapRef.current, { width: 0 });
      gsap.set(otherSubtitleRef.current, { opacity: 0, y: 18 });
      gsap.set(otherFilmGridRef.current, { y: '0vh', opacity: 1, visibility: 'hidden' });
      const rowClipProxies = FILMSTRIP_ROWS.map(() => ({ v: 50 }));
      filmRowRefs.current.forEach((row) => {
        if (row) {
          gsap.set(row, {
            clipPath: 'inset(0% 50% 0% 50%)',
            scaleY: 1,
            opacity: 1,
          });
        }
      });

      wipeBlockRefs.current.forEach((block) => {
        if (block) gsap.set(block, { scaleX: 0, transformOrigin: 'left center' });
      });
      manifestoTextRefs.current.forEach((txt) => {
        if (txt) gsap.set(txt, { opacity: 0 });
      });

      // Prepare About signature stroke paths
      const validSigPaths = sigPathRefs.current.filter(Boolean) as SVGPathElement[];
      validSigPaths.forEach((pathEl) => {
        const len = pathEl.getTotalLength() || 280;
        gsap.set(pathEl, {
          strokeDasharray: len,
          strokeDashoffset: len,
          fillOpacity: 0,
        });
      });

      // =========================================================================
      // UNIFIED PINNED TIMELINE
      // 0.0 -> 1.3: Card Stage — Hero shrinks to 0.34 card; Queen tilts right &
      //             morphs to white; bold red topography & marquees appear
      // 1.3 -> 2.2: Hold Card Stage
      // 2.2 -> 3.3: Card Stage scrolls UP; Manifesto rises & wipes in
      // 3.6 -> 4.35: Hold Manifesto
      // 4.35 -> 5.25: Manifesto scrolls UP with breathing space
      // 5.05 -> 9.0: Side-scrolling About one-liners (Right -> Left) + ghost
      //              parallax + velocity skew + animated Aditya Sharma signature
      // =========================================================================
      let lastWhiteSent = -1;
      let lastEatSent = -1;
      let lastLightSent: boolean | null = null;

      const syncWhiteBackdrop = (t: number) => {
        const raw = Math.max(0, Math.min(1, (t - 10.15) / 0.95));
        const w = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        if (w !== lastWhiteSent) {
          lastWhiteSent = w;
          window.dispatchEvent(
            new CustomEvent('topo-white-morph', {
              detail: { progress: w },
            })
          );
        }

        const eatRaw = Math.max(0, Math.min(1, (t - 15.8) / 1.6));
        const eat = eatRaw < 0.5 ? 2 * eatRaw * eatRaw : 1 - Math.pow(-2 * eatRaw + 2, 2) / 2;
        if (eat !== lastEatSent) {
          lastEatSent = eat;
          window.dispatchEvent(
            new CustomEvent('topo-obsidian-eat', {
              detail: { progress: eat },
            })
          );
        }

        const isLight = w >= 0.45 && eat < 0.52;
        if (isLight !== lastLightSent) {
          lastLightSent = isLight;
          window.dispatchEvent(
            new CustomEvent('nav-light-bg', {
              detail: { light: isLight },
            })
          );
        }
      };

      const masterTl = gsap.timeline({
        onUpdate: () => {
          const t = masterTl.time();
          syncWhiteBackdrop(t);
          const workInteractive = t >= 10.8 && t < 12.85;
          isWorkActiveRef.current = t >= 10.55 && t < 12.85;
          if (workStageRef.current) {
            workStageRef.current.style.pointerEvents = workInteractive ? 'auto' : 'none';
          }
          const otherInteractive = t >= 14.55 && t < 16.05;
          isOtherWorksActiveRef.current = t >= 14.15 && t < 17.35;
          if (!otherInteractive) {
            resetHoverBands();
          }
          if (otherWorksStageRef.current) {
            otherWorksStageRef.current.style.pointerEvents = otherInteractive ? 'auto' : 'none';
          }
          const contactStage = contactRefsRef.current.stage;
          if (contactStage) {
            contactStage.style.pointerEvents = t >= 17.5 ? 'auto' : 'none';
          }
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () =>
            window.innerWidth < 640 ? '+=1300%' : window.innerWidth < 1024 ? '+=1650%' : '+=2050%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            const t = masterTl.time();
            syncWhiteBackdrop(t);
            if (selectedWrapRef.current && t < 12.75) {
              gsap.set(selectedWrapRef.current, { clearProps: 'width' });
            }
            if (selectedGapRef.current && t < 13.07) {
              gsap.set(selectedGapRef.current, {
                width: selectedWrapRef.current
                  ? (parseFloat(getComputedStyle(selectedWrapRef.current).fontSize) || 64) * 0.23
                  : 14,
              });
            }
          },
          onUpdate: (self) => {
            const v = self.getVelocity();
            const impulse = Math.max(-2.4, Math.min(2.4, v * 0.0012));
            if (Math.abs(impulse) > Math.abs(scrollBoost)) {
              scrollBoost = impulse;
            }
            targetSkew = Math.max(-2.6, Math.min(2.6, -v * 0.0011));
          },
        },
      });

      // Reveal bold red topography backdrop as soon as scroll starts
      masterTl.to(
        transitionBgRef.current,
        {
          opacity: 1,
          duration: 0.25,
          ease: 'none',
        },
        0
      );

      // Shrink Hero background & solid text without scaling Queen's parent
      if (heroTopoBg) {
        masterTl.fromTo(
          heroTopoBg,
          {
            scaleX: 1,
            scaleY: 1,
            y: 0,
            filter: 'brightness(1) saturate(1)',
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0), 0 0 0 rgba(0, 0, 0, 0)',
          },
          {
            scaleX: () => (getIsMobile() ? 0.68 : getCardScale()),
            scaleY: () => (getIsMobile() ? 0.46 : getCardScale()),
            y: () => (getIsMobile() ? -window.innerHeight * 0.09 : 0),
            ...(isCoarsePointer ? {} : { filter: 'brightness(0.42) saturate(0.7)' }),
            boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.22), 0 36px 100px rgba(0, 0, 0, 0.78)',
            duration: 1.3,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0
        );
      }

      if (heroSolidWrap) {
        masterTl.fromTo(
          heroSolidWrap,
          {
            scale: 1,
            y: 0,
            opacity: 1,
            transformOrigin: 'center center',
          },
          {
            scale: () => (getIsMobile() ? 0.48 : getCardScale()),
            y: () => (getIsMobile() ? -window.innerHeight * 0.09 : 0),
            opacity: 0.35,
            duration: 1.3,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0
        );
      }

      if (queenRefs.current.maskContainer) {
        masterTl.fromTo(
          queenRefs.current.maskContainer,
          { opacity: 1 },
          {
            opacity: 0,
            duration: 0.35,
            ease: 'power1.out',
            immediateRender: false,
          },
          0.02
        );
      }

      const morphProxy = { t: 0 };
      masterTl.to(
        morphProxy,
        {
          t: 1,
          duration: 1.3,
          ease: 'power2.inOut',
          onUpdate: () => {
            window.dispatchEvent(
              new CustomEvent('queen-morph', {
                detail: { progress: morphProxy.t },
              })
            );
            if (queenRefs.current.wrapper) {
              const mobileQueen = getIsMobile();
              gsap.set(queenRefs.current.wrapper, {
                y: gsap.utils.interpolate(0, mobileQueen ? -window.innerHeight * 0.09 : 0, morphProxy.t),
                scale: gsap.utils.interpolate(
                  1,
                  mobileQueen ? 0.72 : getQueenTargetScale(),
                  morphProxy.t
                ),
                rotation: gsap.utils.interpolate(0, 6.5, morphProxy.t),
              });
            }
          },
        },
        0
      );

      masterTl.to(
        marqueeGroupRef.current,
        {
          opacity: 1,
          duration: 0.55,
          ease: 'power1.out',
        },
        0.25
      );

      // 2. Card Stage scrolls UP off the top while Manifesto rises behind it
      masterTl.to(
        [heroCardRef.current, marqueeGroupRef.current],
        {
          y: '-115vh',
          duration: 1.05,
          ease: 'power2.inOut',
        },
        2.2
      );

      masterTl.to(
        manifestoRef.current,
        {
          y: '0vh',
          duration: 1.08,
          ease: 'power2.inOut',
        },
        2.28
      );

      // 3. Obsidian Wipe Bars reveal Manifesto
      MANIFESTO_LINES.forEach((_, idx) => {
        const block = wipeBlockRefs.current[idx];
        const txt = manifestoTextRefs.current[idx];
        const startAt = 2.52 + idx * 0.11;

        if (block) {
          masterTl.to(
            block,
            {
              scaleX: 1,
              transformOrigin: 'left center',
              duration: 0.28,
              ease: 'power3.inOut',
            },
            startAt
          );

          if (txt) {
            masterTl.set(txt, { opacity: 1 }, startAt + 0.28);
          }

          masterTl.to(
            block,
            {
              scaleX: 0,
              transformOrigin: 'right center',
              duration: 0.34,
              ease: 'power3.inOut',
            },
            startAt + 0.3
          );
        } else if (txt) {
          masterTl.to(txt, { opacity: 1, duration: 0.28 }, startAt);
        }
      });

      // 4. Manifesto scrolls UP off screen with breathing space over red shader
      masterTl.to(
        manifestoRef.current,
        {
          y: '-115vh',
          duration: 0.9,
          ease: 'power2.inOut',
        },
        4.35
      );

      // 5. Deep background ghost parallax during About (ADITYA SHARMA  DESIGN & CODE)
      masterTl.to(
        aboutGhostRef.current,
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power1.out',
        },
        4.95
      );
      masterTl.to(
        aboutGhostRef.current,
        {
          x: () => {
            const ghost = aboutGhostRef.current;
            if (!ghost) return -window.innerWidth;
            return -Math.max(window.innerWidth * 0.8, ghost.scrollWidth - window.innerWidth * 0.85);
          },
          duration: 4.95,
          ease: 'none',
        },
        5.0
      );

      // 6. Side-scrolling Big 7-Beat About Track (Right -> Left)
      if (aboutTrackRef.current) {
        masterTl.fromTo(
          aboutTrackRef.current,
          { x: 0 },
          {
            x: () => {
              const track = aboutTrackRef.current;
              const lastBlock = aboutBlockRefs.current[6];
              if (!track) return 0;
              if (lastBlock) {
                const centerOffset = (window.innerWidth - lastBlock.offsetWidth) / 2;
                return -(lastBlock.offsetLeft - Math.max(24, centerOffset));
              }
              return -Math.max(0, track.scrollWidth - window.innerWidth);
            },
            duration: 4.8,
            ease: 'none',
          },
          5.05
        );
      }

      // 7. Scrubbed Lastoria SVG stroke-draw signature on final About frame (Beat 7)
      if (validSigPaths.length > 0) {
        masterTl.to(
          validSigPaths,
          {
            strokeDashoffset: 0,
            duration: 0.75,
            stagger: 0.04,
            ease: 'power1.inOut',
          },
          9.05
        );
        masterTl.to(
          validSigPaths,
          {
            fillOpacity: 1,
            duration: 0.25,
            ease: 'power1.out',
          },
          9.65
        );
      }

      // 8. About exits & Red Topography Shader morphs smoothly to White -> Selected Work
      masterTl.to(
        [aboutTrackRef.current, aboutGhostRef.current],
        {
          y: '-105vh',
          opacity: 0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        10.1
      );

      masterTl.to(
        workTitleRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.75,
          ease: 'power3.out',
        },
        10.55
      );

      // Float the 6 varied-ratio horizontal project cards in from their nearest viewport edge
      workCardOuterRefs.current.forEach((card, idx) => {
        if (!card) return;
        masterTl.to(
          card,
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          10.8 + idx * 0.14
        );
      });

      // 9. Selected Work -> Other Works:
      //    a) Camera flies forward: cards rush radially outward past all edges
      workCardOuterRefs.current.forEach((card, idx) => {
        if (!card) return;
        const exit = CARD_FLY_OUT_TARGETS[idx] ?? { x: '62vw', y: '-48vh', scale: 2.35, rot: 0 };
        const stagger = ((idx * 37) % 5) * 0.045;
        masterTl.to(
          card,
          {
            x: exit.x,
            y: exit.y,
            scale: exit.scale,
            rotation: exit.rot,
            duration: 0.85,
            ease: 'power2.in',
          },
          12.15 + stagger
        );
        masterTl.to(
          card,
          {
            opacity: 0,
            duration: 0.18,
            ease: 'power1.out',
          },
          12.82 + stagger
        );
      });

      //    b) "SELECTED" shrinks right-to-left (width -> 0), keeping word gap intact until the tail end
      if (selectedWrapRef.current && selectedTextRef.current) {
        masterTl.fromTo(
          selectedWrapRef.current,
          { width: () => selectedTextRef.current?.offsetWidth ?? 0 },
          {
            width: 0,
            duration: 0.56,
            ease: 'power3.inOut',
            immediateRender: false,
          },
          12.75
        );
      }

      if (selectedGapRef.current && workTitleRef.current) {
        masterTl.fromTo(
          selectedGapRef.current,
          {
            width: () =>
              selectedWrapRef.current
                ? (parseFloat(getComputedStyle(selectedWrapRef.current).fontSize) || 64) * 0.23
                : 14,
          },
          {
            width: 0,
            duration: 0.24,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          13.07
        );
      }

      //    c) Centered "WORK" morphs into "Works" & glides to the #other-works heading anchor
      const getMorphDelta = () => {
        const titleEl = workTitleRef.current;
        const wrapEl = workWordWrapRef.current;
        const upperEl = workWordUpperRef.current;
        const morphEl = workWordMorphRef.current;
        const headingEl = otherHeadingRef.current;
        const dstSpan = otherWorksSpanRef.current;
        if (!titleEl || !wrapEl || !upperEl || !morphEl || !headingEl || !dstSpan) {
          return { x: 0, y: 0, scale: 0.55 };
        }
        const titleRect = titleEl.getBoundingClientRect();
        const headingRect = headingEl.getBoundingClientRect();
        const srcFontSize = parseFloat(getComputedStyle(upperEl).fontSize) || 100;
        const dstFontSize = parseFloat(getComputedStyle(dstSpan).fontSize) || 56;
        const scale = dstFontSize / Math.max(srcFontSize, 1);
        // workWordMorphRef is left-0 inside workWordWrapRef, so its scaled center sits
        // half of (morphWidth - wrapWidth) * scale to the right of wrapEl's center.
        const extraHalf = (morphEl.offsetWidth - wrapEl.offsetWidth) * 0.5 * scale;
        const srcCenterX = titleRect.left + titleRect.width * 0.5;
        const srcCenterY = titleRect.top + titleRect.height * 0.5;
        const dstCenterX = headingRect.left + dstSpan.offsetWidth * 0.5 - extraHalf;
        const dstCenterY = headingRect.top + dstSpan.offsetHeight * 0.5;
        return {
          x: dstCenterX - srcCenterX,
          y: dstCenterY - srcCenterY,
          scale,
        };
      };

      if (workWordWrapRef.current) {
        masterTl.to(
          workWordWrapRef.current,
          {
            x: () => getMorphDelta().x,
            y: () => getMorphDelta().y,
            scale: () => getMorphDelta().scale,
            duration: 0.72,
            ease: 'power3.inOut',
          },
          13.52
        );
      }

      if (workWordUpperRef.current) {
        masterTl
          .to(
            workWordUpperRef.current,
            { color: '#090909', duration: 0.24, ease: 'power1.inOut' },
            13.52
          )
          .to(
            workWordUpperRef.current,
            { opacity: 0, duration: 0.12, ease: 'power1.inOut' },
            13.68
          );
      }

      if (workWordMorphRef.current) {
        masterTl.to(
          workWordMorphRef.current,
          { opacity: 1, duration: 0.12, ease: 'power1.inOut' },
          13.68
        );
      }

      //    d) Seamless handoff to #other-works heading & reverse expand "Other "
      masterTl
        .set(workTitleRef.current, { opacity: 0 }, 14.24)
        .set(otherWorksSpanRef.current, { opacity: 1 }, 14.24);

      if (otherGapRef.current && otherHeadingRef.current) {
        masterTl.fromTo(
          otherGapRef.current,
          { width: 0 },
          {
            width: () =>
              otherHeadingRef.current
                ? (parseFloat(getComputedStyle(otherHeadingRef.current).fontSize) || 56) * 0.23
                : 12,
            duration: 0.18,
            ease: 'power2.out',
            immediateRender: false,
          },
          14.28
        );
      }

      if (otherWordWrapRef.current && otherWordTextRef.current) {
        masterTl.fromTo(
          otherWordWrapRef.current,
          { width: 0 },
          {
            width: () => otherWordTextRef.current?.offsetWidth ?? 0,
            duration: 0.55,
            ease: 'power3.inOut',
            immediateRender: false,
          },
          14.28
        );
      }

      if (otherSubtitleRef.current) {
        masterTl.to(
          otherSubtitleRef.current,
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          14.32
        );
      }

      masterTl.set(otherFilmGridRef.current, { visibility: 'visible' }, 14.18);

      filmRowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const startAt = 14.22 + idx * 0.22;
        const clipProxy = rowClipProxies[idx];
        masterTl.to(
          clipProxy,
          {
            v: 0,
            duration: 0.48,
            ease: 'power3.out',
            onUpdate: () => {
              row.style.clipPath = `inset(0% ${clipProxy.v.toFixed(2)}% 0% ${clipProxy.v.toFixed(2)}%)`;
            },
          },
          startAt
        );
      });

      // Hold Other Works cleanly before the obsidian island eat drops into Contact
      masterTl.to({}, { duration: 0.6 }, 15.2);

      // 5c. Hard-edged obsidian islands eat Other Works (15.8 -> 17.4), then directly reveal Contact CTA
      const cRefs = contactRefsRef.current;
      if (cRefs.heading) gsap.set(cRefs.heading, { y: 28, opacity: 0 });
      if (cRefs.leftHand) gsap.set(cRefs.leftHand, { xPercent: -48, yPercent: 18, rotate: -6, opacity: 0 });
      if (cRefs.rightHand) gsap.set(cRefs.rightHand, { xPercent: 48, yPercent: -18, rotate: 6, opacity: 0 });
      if (cRefs.ctaMeta) gsap.set(cRefs.ctaMeta, { y: 14, opacity: 0 });
      if (cRefs.footerBar) gsap.set(cRefs.footerBar, { opacity: 0 });

      if (cRefs.heading) {
        masterTl.to(
          cRefs.heading,
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          17.35
        );
      }

      if (cRefs.leftHand) {
        masterTl.to(
          cRefs.leftHand,
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
          17.85
        );
      }
      if (cRefs.rightHand) {
        masterTl.to(
          cRefs.rightHand,
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
          17.85
        );
      }

      const ctaMetaTargets = [cRefs.ctaMeta, cRefs.footerBar].filter(Boolean);
      if (ctaMetaTargets.length > 0) {
        masterTl.to(
          ctaMetaTargets,
          { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
          18.35
        );
      }

      // Hold cleanly on completed CTA
      masterTl.to({}, { duration: 0.45 }, 18.85);

      const STAGE_TIME_MAP: Record<string, number> = {
        '#': 0,
        '#hero': 0,
        '#about': 5.25,
        '#work': WORK_ALIGNED_TIME,
        '#contact': 18.85,
      };

      const scrollToTimelineTime = (
        targetTime: number,
        durationSec: number,
        onDone?: () => void
      ) => {
        const st = masterTl.scrollTrigger;
        if (!st) {
          onDone?.();
          return;
        }
        cancelWorkAlign();
        const duration = masterTl.duration();
        const progress = duration > 0 ? Math.min(1, Math.max(0, targetTime / duration)) : 0;
        const targetY = targetTime === 0 ? 0 : st.start + (st.end - st.start) * progress;

        if (prefersReducedMotion) {
          window.scrollTo(0, targetY);
          ScrollTrigger.update();
          onDone?.();
          return;
        }

        const scrollProxy = { y: window.scrollY };
        activeAlignTween = gsap.to(scrollProxy, {
          y: targetY,
          duration: durationSec,
          ease: 'power2.inOut',
          onUpdate: () => {
            window.scrollTo(0, scrollProxy.y);
          },
          onComplete: () => {
            activeAlignTween = null;
            ScrollTrigger.update();
            if (onDone) {
              activeSettleCall = gsap.delayedCall(0.18, () => {
                activeSettleCall = null;
                onDone();
              });
            }
          },
        });
      };

      alignSelectedWorkRef.current = (onAligned: () => void) => {
        const st = masterTl.scrollTrigger;
        const t = masterTl.time();
        if (!st || (t >= 11.98 && t <= 12.16)) {
          onAligned();
          return;
        }
        scrollToTimelineTime(WORK_ALIGNED_TIME, 0.65, onAligned);
      };

      navigateHandler = (e: Event) => {
        const target = (e as CustomEvent<{ target?: string }>).detail?.target;
        if (!target || !(target in STAGE_TIME_MAP)) return;
        scrollToTimelineTime(STAGE_TIME_MAP[target], 0.9);
      };

      let isMounted = true;
      window.addEventListener('folio-navigate', navigateHandler);
      window.addEventListener('wheel', cancelWorkAlign, { passive: true });
      window.addEventListener('touchstart', cancelWorkAlign, { passive: true });
      document.fonts?.ready.then(() => {
        if (isMounted) ScrollTrigger.refresh();
      });

      return () => {
        isMounted = false;
      };
    }, sectionRef);

    return () => {
      cancelWorkAlign();
      alignSelectedWorkRef.current = null;
      if (navigateHandler) {
        window.removeEventListener('folio-navigate', navigateHandler);
      }
      window.removeEventListener('wheel', cancelWorkAlign);
      window.removeEventListener('touchstart', cancelWorkAlign);
      gsap.ticker.remove(tickMotion);
      window.removeEventListener('pointermove', onWorkPointerMove);
      document.removeEventListener('pointerleave', onWorkPointerLeave);
      cleanupHoverState();
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === sectionRef.current) {
          st.kill();
        }
      });
    };
  }, [
    aboutBlockRefs,
    aboutGhostRef,
    aboutTrackRef,
    alignSelectedWorkRef,
    cleanupHoverState,
    contactRefsRef,
    filmRowRefs,
    filmTrackRefs,
    heroCardRef,
    hoveredFilmRowRef,
    isExpandedRef,
    isOtherWorksActiveRef,
    isWorkActiveRef,
    manifestoRef,
    manifestoTextRefs,
    marqueeGroupRef,
    otherFilmGridRef,
    otherGapRef,
    otherHeadingRef,
    otherSubtitleRef,
    otherWordTextRef,
    otherWordWrapRef,
    otherWorksSpanRef,
    otherWorksStageRef,
    pointerSpeedYRef,
    queenRefs,
    quote1TrackRef,
    quote2TrackRef,
    resetHoverBands,
    sectionRef,
    selectedGapRef,
    selectedTextRef,
    selectedWrapRef,
    sigPathRefs,
    sigPaths,
    transitionBgRef,
    wipeBlockRefs,
    workCardInnerRefs,
    workCardOuterRefs,
    workStageRef,
    workTitleRef,
    workWordMorphRef,
    workWordUpperRef,
    workWordWrapRef,
  ]);
}
