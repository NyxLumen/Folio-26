import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import type { WorkCardItem, WorkGalleryItem } from '@/data/works/types';
import WorkMedia from './WorkMedia';

export type { WorkCardItem };

interface WorkDetailModalProps {
  card: WorkCardItem;
  sourceEl: HTMLElement | null;
  onClosed: () => void;
}

export default function WorkDetailModal({
  card,
  sourceEl,
  onClosed,
}: WorkDetailModalProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closingCoverRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);

  // Custom minimal auto-hiding pill scrollbar for modal scroll area
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<number | null>(null);
  const draggingRef = useRef(false);
  const [thumbVisible, setThumbVisible] = useState(false);

  const isCaseStudy = card.kind === 'case-study';

  const getTargetMetrics = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(vw * 0.92, isCaseStudy ? 980 : 840);
    const height = isCaseStudy ? vh * 0.86 : Math.min(vh * 0.82, 620);
    const left = (vw - width) / 2;
    const top = (vh - height) / 2;
    const heroMin = Math.min(isCaseStudy ? 220 : 190, Math.round(vh * 0.34));
    const heroHeight = Math.max(
      heroMin,
      Math.round(vh * (isCaseStudy ? 0.42 : 0.34))
    );
    return { top, left, width, height, heroHeight };
  };

  // Physical card expansion from exact source card coordinates
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const scrollArea = scrollAreaRef.current;
    const heroMedia = heroMediaRef.current;
    const backdrop = backdropRef.current;
    if (!frame || !scrollArea || !heroMedia || !backdrop) return;

    const dst = getTargetMetrics();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sourceEl) {
      gsap.set(backdrop, { opacity: 1 });
      gsap.set(frame, { top: dst.top, left: dst.left, width: dst.width, height: dst.height });
      gsap.set(heroMedia, { height: dst.heroHeight });
      scrollArea.style.overflowY = 'auto';
      if (closeBtnRef.current) gsap.set(closeBtnRef.current, { opacity: 1 });
      return;
    }

    const srcRect = sourceEl.getBoundingClientRect();
    sourceEl.style.opacity = '0';

    scrollArea.style.overflowY = 'hidden';
    scrollArea.scrollTop = 0;

    gsap.set(backdrop, { opacity: 0 });
    gsap.set(frame, {
      top: srcRect.top,
      left: srcRect.left,
      width: srcRect.width,
      height: srcRect.height,
    });
    // Hero media fills 100% of the card at start so there is zero flash or jump
    gsap.set(heroMedia, { height: srcRect.height });
    if (closeBtnRef.current) gsap.set(closeBtnRef.current, { opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        scrollArea.style.overflowY = 'auto';
      },
    });

    tl.to(backdrop, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 0)
      .to(
        frame,
        {
          top: dst.top,
          left: dst.left,
          width: dst.width,
          height: dst.height,
          duration: 0.6,
          ease: 'expo.inOut',
        },
        0
      )
      .to(
        heroMedia,
        {
          height: dst.heroHeight,
          duration: 0.6,
          ease: 'expo.inOut',
        },
        0
      );

    if (closeBtnRef.current) {
      tl.to(closeBtnRef.current, { opacity: 1, duration: 0.25, ease: 'power2.out' }, 0.35);
    }

    return () => {
      tl.kill();
    };
  }, [sourceEl, isCaseStudy]);

  // Keep modal centered on window resize
  useEffect(() => {
    const onResize = () => {
      if (isClosingRef.current || !frameRef.current || !heroMediaRef.current) return;
      const dst = getTargetMetrics();
      gsap.set(frameRef.current, {
        top: dst.top,
        left: dst.left,
        width: dst.width,
        height: dst.height,
      });
      gsap.set(heroMediaRef.current, { height: dst.heroHeight });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  });

  // Sync minimal pill scrollbar with modal scroll container
  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    if (!scrollArea) return;

    let rafId = 0;

    const updateThumb = () => {
      const thumb = thumbRef.current;
      const track = trackRef.current;
      if (!thumb || !track) return;

      const scrollHeight = scrollArea.scrollHeight;
      const clientHeight = scrollArea.clientHeight;
      const maxScroll = Math.max(scrollHeight - clientHeight, 0);
      if (maxScroll <= 2) {
        thumb.style.height = '0px';
        return;
      }

      const trackHeight = track.clientHeight;
      const rawHeight = (clientHeight / scrollHeight) * trackHeight;
      const thumbHeight = Math.max(32, Math.min(88, rawHeight));
      const progress = Math.min(1, Math.max(0, scrollArea.scrollTop / maxScroll));
      const travel = Math.max(trackHeight - thumbHeight, 0);

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translate3d(0, ${(progress * travel).toFixed(1)}px, 0)`;
    };

    const scheduleHide = () => {
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => {
        if (!draggingRef.current) setThumbVisible(false);
      }, 850);
    };

    const handleScroll = () => {
      setThumbVisible(true);
      scheduleHide();
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          updateThumb();
        });
      }
    };

    updateThumb();
    scrollArea.addEventListener('scroll', handleScroll, { passive: true });
    const ro = new ResizeObserver(updateThumb);
    ro.observe(scrollArea);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      scrollArea.removeEventListener('scroll', handleScroll);
      ro.disconnect();
    };
  }, [card.id]);

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const scrollArea = scrollAreaRef.current;
    if (!scrollArea) return;

    draggingRef.current = true;
    const startY = e.clientY;
    const startScroll = scrollArea.scrollTop;
    setThumbVisible(true);
    if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);

    const onMove = (ev: PointerEvent) => {
      if (!draggingRef.current || !trackRef.current || !thumbRef.current) return;
      const maxScroll = Math.max(scrollArea.scrollHeight - scrollArea.clientHeight, 1);
      const travel = Math.max(trackRef.current.clientHeight - thumbRef.current.clientHeight, 1);
      const deltaY = ev.clientY - startY;
      scrollArea.scrollTop = Math.max(0, Math.min(maxScroll, startScroll + (deltaY / travel) * maxScroll));
    };

    const onUp = () => {
      draggingRef.current = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      hideTimerRef.current = window.setTimeout(() => setThumbVisible(false), 850);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Physical fold-back animation into the original floating card
  const handleRequestClose = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const frame = frameRef.current;
    const scrollArea = scrollAreaRef.current;
    const heroMedia = heroMediaRef.current;
    const backdrop = backdropRef.current;
    const closingCover = closingCoverRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !frame || !scrollArea || !heroMedia || !backdrop || !sourceEl) {
      if (sourceEl) sourceEl.style.opacity = '1';
      onClosed();
      return;
    }

    const srcRect = sourceEl.getBoundingClientRect();
    const frameRect = frame.getBoundingClientRect();
    const heroRect = heroMedia.getBoundingClientRect();
    const visibleHeroBottom = Math.max(0, Math.min(frameRect.height, heroRect.bottom - frameRect.top));
    const startCoverPct = frameRect.height > 0 ? (visibleHeroBottom / frameRect.height) * 100 : 100;

    scrollArea.style.overflowY = 'hidden';
    if (trackRef.current) {
      trackRef.current.style.opacity = '0';
    }

    if (closingCover) {
      closingCover.classList.remove('hidden');
      gsap.set(closingCover, { height: `${startCoverPct.toFixed(3)}%` });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sourceEl.style.opacity = '1';
        onClosed();
      },
    });

    if (closeBtnRef.current) {
      tl.to(closeBtnRef.current, { opacity: 0, duration: 0.1, ease: 'power1.in' }, 0);
    }

    if (closingCover) {
      // Wipe the crimson artwork curtain cleanly over the editorial sheet in % units
      // before the frame shrinks back, so zero white face or transparent text ever leaks.
      tl.to(
        closingCover,
        {
          height: '100%',
          duration: 0.13,
          ease: 'power2.inOut',
        },
        0
      )
        .set(scrollArea, { visibility: 'hidden' }, 0.13)
        .set(frame, { backgroundColor: '#090909' }, 0.13);
    }

    tl.to(backdrop, { opacity: 0, duration: 0.38, ease: 'power2.out' }, 0.14)
      .to(
        frame,
        {
          top: srcRect.top,
          left: srcRect.left,
          width: srcRect.width,
          height: srcRect.height,
          duration: 0.44,
          ease: 'expo.inOut',
        },
        0.13
      );
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleRequestClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] pointer-events-none">
      {/* Backdrop scrim (sibling so fading it never fades the shrinking card frame) */}
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-[#090909]/60 backdrop-blur-md pointer-events-auto"
        onClick={handleRequestClose}
        aria-hidden="true"
      />

      {/* Physically expanding & shrinking project frame */}
      <div
        ref={frameRef}
        role="dialog"
        aria-modal="true"
        aria-label={card.title}
        onClick={(e) => e.stopPropagation()}
        className="fixed overflow-hidden bg-[#F5F4F0] text-[#090909] shadow-[0_44px_120px_rgba(0,0,0,0.68)] will-change-[top,left,width,height] pointer-events-auto"
      >
        {/* Full-bleed closing artwork curtain (sweeps cleanly down before shrink-back) */}
        <div
          ref={closingCoverRef}
          aria-hidden="true"
          className="hidden absolute top-0 left-0 w-full z-20 pointer-events-none overflow-hidden"
        >
          <WorkMedia
            media={card.cover}
            fallbackGradient={card.accentGradient}
            altFallback={card.title}
            gridSize={32}
            priority
          />
        </div>

        {/* Scrollable Container with Hidden Native Scrollbar */}
        <div
          ref={scrollAreaRef}
          className="w-full h-full overflow-y-auto overflow-x-hidden no-scrollbar"
        >
          {/* Full-Bleed Opening Visual (starts at 100% of clicked card height) */}
          <div
            ref={heroMediaRef}
            className="relative w-full shrink-0"
          >
            <WorkMedia
              media={card.cover}
              fallbackGradient={card.accentGradient}
              altFallback={card.title}
              gridSize={32}
              priority
            />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleRequestClose}
              className="absolute top-4 right-4 w-9 h-9 bg-[#090909]/85 hover:bg-[#C20E2D] text-white flex items-center justify-center transition-colors cursor-pointer z-20"
              aria-label="Close project view"
            >
              <X size={17} />
            </button>
          </div>

          {/* Editorial Body */}
          <div ref={bodyRef} className="p-6 sm:p-10 md:p-12 flex flex-col gap-12">
            {isCaseStudy ? (
              <>
                <div className="flex flex-col gap-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                    <h3
                      className="lg:col-span-7 text-4xl sm:text-6xl leading-[0.92] tracking-[-0.02em] text-[#090909]"
                      style={{ fontFamily: "'Harmond', Georgia, serif", fontWeight: 600 }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="lg:col-span-5 text-lg sm:text-xl leading-snug tracking-[-0.02em] text-[#1A1A1E]"
                      style={{ fontFamily: "'Nohemi', 'Geist', sans-serif", fontWeight: 400 }}
                    >
                      {card.thesis}
                    </p>
                  </div>

                  <dl
                    className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#090909]/15 text-sm"
                    style={{ fontFamily: "'Geist', sans-serif" }}
                  >
                    <div>
                      <dt className="text-xs text-[#6E6E75]">Role</dt>
                      <dd className="text-[#090909] font-medium mt-1">{card.role}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6E6E75]">Year</dt>
                      <dd className="text-[#090909] font-medium mt-1">{card.year}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6E6E75]">Built with</dt>
                      <dd className="text-[#090909] mt-1">{card.stack.join(', ')}</dd>
                    </div>
                  </dl>
                </div>

                {card.challenge && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-8 border-t border-[#090909]/12 items-start">
                    <h4
                      className="md:col-span-4 text-2xl sm:text-3xl text-[#090909]"
                      style={{ fontFamily: "'Harmond', Georgia, serif", fontWeight: 600 }}
                    >
                      The challenge
                    </h4>
                    <p
                      className="md:col-span-8 text-[15px] sm:text-base text-[#27272B] leading-[1.72] max-w-[58ch]"
                      style={{ fontFamily: "'Geist', sans-serif" }}
                    >
                      {card.challenge}
                    </p>
                  </div>
                )}

                {card.gallery && card.gallery.length > 0 && (
                  <CaseStudyGallery
                    items={card.gallery}
                    fallbackGradient={card.secondaryGradient}
                    title={card.title}
                  />
                )}

                {card.craft && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-8 border-t border-[#090909]/12 items-start">
                    <h4
                      className="md:col-span-4 text-2xl sm:text-3xl text-[#090909]"
                      style={{ fontFamily: "'Harmond', Georgia, serif", fontWeight: 600 }}
                    >
                      Craft &amp; execution
                    </h4>
                    <p
                      className="md:col-span-8 text-[15px] sm:text-base text-[#27272B] leading-[1.72] max-w-[58ch]"
                      style={{ fontFamily: "'Geist', sans-serif" }}
                    >
                      {card.craft}
                    </p>
                  </div>
                )}

                <div
                  className="pt-8 border-t border-[#090909]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                  style={{ fontFamily: "'Geist', sans-serif" }}
                >
                  <p className="text-sm text-[#27272B] max-w-[50ch]">
                    {card.outcome || card.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <WorkLinkActions links={card.links} />
                    <button
                      type="button"
                      onClick={handleRequestClose}
                      className="px-5 py-2.5 bg-[#090909] text-white text-xs font-medium hover:bg-[#C20E2D] transition-colors cursor-pointer"
                    >
                      Close case study
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
                <div className="md:col-span-7 flex flex-col gap-4">
                  <h3
                    className="text-3xl sm:text-5xl leading-[0.96] tracking-[-0.02em] text-[#090909]"
                    style={{ fontFamily: "'Harmond', Georgia, serif", fontWeight: 600 }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-[15px] sm:text-base text-[#27272B] leading-[1.68] max-w-[54ch]"
                    style={{ fontFamily: "'Geist', sans-serif" }}
                  >
                    {card.summary}
                  </p>
                </div>

                <div
                  className="md:col-span-5 md:border-l md:border-[#090909]/12 md:pl-8 flex flex-col justify-between gap-6 text-sm"
                  style={{ fontFamily: "'Geist', sans-serif" }}
                >
                  <dl className="flex flex-col gap-4">
                    <div>
                      <dt className="text-xs text-[#6E6E75]">Discipline</dt>
                      <dd className="text-[#090909] font-medium mt-0.5">{card.discipline}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6E6E75]">Year</dt>
                      <dd className="text-[#090909] font-medium mt-0.5">{card.year}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6E6E75]">Built with</dt>
                      <dd className="text-[#090909] mt-0.5 leading-relaxed">
                        {card.stack.join(', ')}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-4 border-t border-[#090909]/12 flex flex-wrap items-center justify-between gap-4">
                    <WorkLinkActions links={card.links} />
                    <button
                      type="button"
                      onClick={handleRequestClose}
                      className="px-4 py-2 bg-[#090909] text-white text-xs font-medium hover:bg-[#C20E2D] transition-colors cursor-pointer ml-auto"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Custom Minimal Auto-Hiding Pill Scrollbar (matches page-wide pill) */}
        <div
          ref={trackRef}
          aria-hidden="true"
          className="absolute right-1 top-2 bottom-2 w-2 z-30 pointer-events-none select-none flex justify-end"
        >
          <div
            ref={thumbRef}
            onPointerDown={handleThumbPointerDown}
            className={`w-[4px] rounded-full bg-[#090909] pointer-events-auto cursor-grab active:cursor-grabbing will-change-transform transition-opacity duration-300 ease-out ${
              thumbVisible ? 'opacity-85' : 'opacity-0'
            }`}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

function WorkLinkActions({
  links,
}: {
  links?: WorkCardItem['links'];
}) {
  const hasAny = Boolean(links?.live || links?.repo || links?.prototype);
  if (!hasAny) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {links?.live && (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C20E2D] hover:text-[#090909] transition-colors"
        >
          <span>{links.liveLabel ?? 'Visit live site'}</span>
          <ArrowUpRight size={14} />
        </a>
      )}
      {links?.prototype && (
        <a
          href={links.prototype}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#090909]/75 hover:text-[#C20E2D] transition-colors"
        >
          <span>Prototype</span>
          <ArrowUpRight size={14} />
        </a>
      )}
      {links?.repo && (
        <a
          href={links.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#090909]/75 hover:text-[#C20E2D] transition-colors"
        >
          <span>Source</span>
          <ArrowUpRight size={14} />
        </a>
      )}
    </div>
  );
}

function CaseStudyGallery({
  items,
  fallbackGradient,
  title,
}: {
  items: WorkGalleryItem[];
  fallbackGradient: string;
  title: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      {items.map((item, idx) => {
        const spanClass =
          item.layout === 'wide'
            ? 'md:col-span-12'
            : item.layout === 'third'
              ? 'md:col-span-4'
              : 'md:col-span-6';
        const aspectClass =
          item.aspectClass ??
          (item.layout === 'wide'
            ? 'aspect-[21/9]'
            : item.layout === 'third'
              ? 'aspect-[4/5]'
              : 'aspect-[16/10]');

        return (
          <figure key={idx} className={`${spanClass} flex flex-col gap-2.5`}>
            <div className={`w-full overflow-hidden ${aspectClass}`}>
              <WorkMedia
                media={item.media}
                fallbackGradient={item.fallbackGradient ?? fallbackGradient}
                altFallback={item.caption ?? `${title} frame ${idx + 1}`}
                showGrid={!item.media}
              />
            </div>
            {item.caption && (
              <figcaption
                className="text-xs text-[#5A5A62]"
                style={{ fontFamily: "'Geist', sans-serif" }}
              >
                {item.caption}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
