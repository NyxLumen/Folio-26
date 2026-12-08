import { useEffect, useRef, useState } from 'react';

export default function MinimalScrollbar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<number | null>(null);
  const draggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  const [visible, setVisible] = useState(false);
  const [isOnRedBg, setIsOnRedBg] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const updateMetrics = () => {
      const doc = document.documentElement;
      const scrollHeight = doc.scrollHeight;
      const clientHeight = window.innerHeight;
      const maxScroll = Math.max(scrollHeight - clientHeight, 0);
      const trackHeight = trackRef.current?.clientHeight || clientHeight - 24;

      if (!thumbRef.current || maxScroll <= 0) return;

      // Proportional thumb height clamped to a sleek minimal pill size
      const rawHeight = (clientHeight / scrollHeight) * trackHeight;
      const thumbHeight = Math.max(36, Math.min(96, rawHeight));
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const travel = Math.max(trackHeight - thumbHeight, 0);
      const y = progress * travel;

      thumbRef.current.style.height = `${thumbHeight}px`;
      thumbRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;

      // Hero is black (#090909) near top -> White pill;
      // Card Stage, Manifesto, About (red) & Selected Work, Other Works (white) -> Black pill
      setIsOnRedBg(window.scrollY > clientHeight * 0.12);
    };

    const scheduleHide = () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = window.setTimeout(() => {
        if (!draggingRef.current) {
          setVisible(false);
        }
      }, 850);
    };

    const handleScroll = () => {
      setVisible(true);
      scheduleHide();
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          updateMetrics();
        });
      }
    };

    const handleResize = () => {
      updateMetrics();
    };

    updateMetrics();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(document.documentElement);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
    };
  }, []);

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    draggingRef.current = true;
    dragStartYRef.current = e.clientY;
    dragStartScrollRef.current = window.scrollY;
    setVisible(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (!draggingRef.current || !trackRef.current || !thumbRef.current) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const trackHeight = trackRef.current.clientHeight;
      const thumbHeight = thumbRef.current.clientHeight;
      const travel = Math.max(trackHeight - thumbHeight, 1);
      const deltaY = moveEvent.clientY - dragStartYRef.current;
      const nextScroll = dragStartScrollRef.current + (deltaY / travel) * maxScroll;
      window.scrollTo({ top: Math.max(0, Math.min(maxScroll, nextScroll)), behavior: 'instant' });
    };

    const onPointerUp = () => {
      draggingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      hideTimerRef.current = window.setTimeout(() => {
        setVisible(false);
      }, 850);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="fixed right-1 top-2 bottom-2 w-2 z-50 pointer-events-none select-none flex justify-end"
    >
      <div
        ref={thumbRef}
        onPointerDown={handleThumbPointerDown}
        className={`w-[4px] sm:w-[5px] rounded-full pointer-events-auto cursor-grab active:cursor-grabbing will-change-transform transition-[opacity,background-color] duration-300 ease-out ${
          visible ? 'opacity-90' : 'opacity-0'
        } ${isOnRedBg ? 'bg-[#090909]' : 'bg-white'}`}
      />
    </div>
  );
}
