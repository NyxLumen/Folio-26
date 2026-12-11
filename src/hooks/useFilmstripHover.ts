import { useCallback, useRef, useState } from 'react';
import type React from 'react';
import { gsap } from '@/lib/gsap';
import { FILMSTRIP_ROWS } from '@/data/showcaseData';

interface RowDarkProxy {
  top: number;
  bot: number;
  topSign: number;
  botSign: number;
  cursorX: number;
}

/**
 * Manages the Other Works filmstrip row hover state and synchronizes dark-band
 * reveal coordinates with the white TopographicShaderBackground via custom events.
 */
export function useFilmstripHover(
  filmRowRefs: React.MutableRefObject<(HTMLDivElement | null)[]>,
  pointerSpeedYRef: React.MutableRefObject<number>
) {
  const hoveredFilmRowRef = useRef<number | null>(null);
  const [activeFilmRow, setActiveFilmRow] = useState<number | null>(null);
  const rowEnterTimersRef = useRef<(number | null)[]>(FILMSTRIP_ROWS.map(() => null));
  const rowDarkProxiesRef = useRef<RowDarkProxy[]>(
    FILMSTRIP_ROWS.map(() => ({
      top: 0,
      bot: 0,
      topSign: 0,
      botSign: 0,
      cursorX: 0.5,
    }))
  );

  const syncDarkBands = useCallback(() => {
    const vh = Math.max(window.innerHeight, 1);
    const bands: [number, number, number, number][] = [];
    const curves: [number, number, number][] = [];

    rowDarkProxiesRef.current.forEach((proxy, idx) => {
      const row = filmRowRefs.current[idx];
      if (!row || Math.abs(proxy.bot - proxy.top) < 0.001) {
        bands.push([0, 0, 0, 0]);
        curves.push([proxy.cursorX, 0, 0]);
        return;
      }
      const rect = row.getBoundingClientRect();
      const rowMinY = Math.max(0, Math.min(1, 1 - rect.bottom / vh));
      const rowMaxY = Math.max(0, Math.min(1, 1 - rect.top / vh));
      const rowSpan = Math.max(rowMaxY - rowMinY, 0.001);

      const domTop = rect.top + proxy.top * rect.height;
      const domBot = rect.top + proxy.bot * rect.height;
      const fillBotUv = Math.max(0, Math.min(1, 1 - domBot / vh));
      const fillTopUv = Math.max(0, Math.min(1, 1 - domTop / vh));

      const topArc = proxy.topSign * Math.sin(Math.PI * proxy.top) * rowSpan * 0.44;
      const botArc = proxy.botSign * Math.sin(Math.PI * proxy.bot) * rowSpan * 0.44;

      bands.push([rowMinY, rowMaxY, fillBotUv, fillTopUv]);
      curves.push([proxy.cursorX, topArc, botArc]);
    });

    window.dispatchEvent(new CustomEvent('topo-dark-bands', { detail: { bands, curves } }));
  }, [filmRowRefs]);

  const triggerRowFill = useCallback(
    (rowIdx: number, fromTop: boolean, clientX: number, fast: boolean) => {
      const proxy = rowDarkProxiesRef.current[rowIdx];
      if (!proxy) return;
      hoveredFilmRowRef.current = rowIdx;
      setActiveFilmRow(rowIdx);
      gsap.killTweensOf(proxy);

      const vw = Math.max(window.innerWidth, 1);
      proxy.cursorX = Math.max(0.04, Math.min(0.96, clientX / vw));

      if (fromTop) {
        proxy.top = 0;
        proxy.bot = 0;
        proxy.topSign = 0;
        proxy.botSign = -1;
      } else {
        proxy.top = 1;
        proxy.bot = 1;
        proxy.topSign = 1;
        proxy.botSign = 0;
      }
      syncDarkBands();

      gsap.to(proxy, {
        top: 0,
        bot: 1,
        duration: fast ? 0.22 : 0.34,
        ease: 'power3.out',
        onUpdate: syncDarkBands,
        onComplete: () => {
          proxy.topSign = 0;
          proxy.botSign = 0;
          syncDarkBands();
        },
      });
    },
    [syncDarkBands]
  );

  const handleRowHoverEnter = useCallback(
    (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const existingTimer = rowEnterTimersRef.current[rowIdx];
      if (existingTimer !== null) {
        window.clearTimeout(existingTimer);
        rowEnterTimersRef.current[rowIdx] = null;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const fromTop = e.clientY - rect.top < rect.height * 0.5;
      const enterX = e.clientX;
      const speedY = pointerSpeedYRef.current;

      // Require a 45ms dwell when whipping vertically across rows so intermediate rows don't flash.
      if (speedY >= 0.85) {
        rowEnterTimersRef.current[rowIdx] = window.setTimeout(() => {
          rowEnterTimersRef.current[rowIdx] = null;
          triggerRowFill(rowIdx, fromTop, enterX, true);
        }, 45);
        return;
      }

      triggerRowFill(rowIdx, fromTop, enterX, false);
    },
    [pointerSpeedYRef, triggerRowFill]
  );

  const handleRowHoverMove = useCallback(
    (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const proxy = rowDarkProxiesRef.current[rowIdx];
      if (!proxy) return;
      const vw = Math.max(window.innerWidth, 1);
      proxy.cursorX = Math.max(0.04, Math.min(0.96, e.clientX / vw));
      if (gsap.isTweening(proxy)) syncDarkBands();
    },
    [syncDarkBands]
  );

  const handleRowHoverLeave = useCallback(
    (rowIdx: number, e: React.MouseEvent<HTMLDivElement>) => {
      const pendingTimer = rowEnterTimersRef.current[rowIdx];
      if (pendingTimer !== null) {
        window.clearTimeout(pendingTimer);
        rowEnterTimersRef.current[rowIdx] = null;
        return;
      }

      if (hoveredFilmRowRef.current === rowIdx) {
        hoveredFilmRowRef.current = null;
      }
      setActiveFilmRow((prev) => (prev === rowIdx ? null : prev));

      const rect = e.currentTarget.getBoundingClientRect();
      const leavingTop = e.clientY - rect.top < rect.height * 0.5;
      const proxy = rowDarkProxiesRef.current[rowIdx];
      if (!proxy) return;

      const vw = Math.max(window.innerWidth, 1);
      proxy.cursorX = Math.max(0.04, Math.min(0.96, e.clientX / vw));
      gsap.killTweensOf(proxy);

      const targetFrac = leavingTop ? 0 : 1;
      proxy.topSign = leavingTop ? 0 : -0.82;
      proxy.botSign = leavingTop ? 0.82 : 0;

      gsap.to(proxy, {
        top: targetFrac,
        bot: targetFrac,
        duration: pointerSpeedYRef.current >= 0.85 ? 0.17 : 0.28,
        ease: 'power2.inOut',
        onUpdate: syncDarkBands,
        onComplete: () => {
          proxy.topSign = 0;
          proxy.botSign = 0;
          syncDarkBands();
        },
      });
    },
    [pointerSpeedYRef, syncDarkBands]
  );

  const resetHoverBands = useCallback(() => {
    hoveredFilmRowRef.current = null;
    setActiveFilmRow((prev) => (prev !== null ? null : prev));
    rowEnterTimersRef.current.forEach((timerId, idx) => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        rowEnterTimersRef.current[idx] = null;
      }
    });
    let hadActiveBand = false;
    rowDarkProxiesRef.current.forEach((p) => {
      if (Math.abs(p.bot - p.top) > 0.001) {
        hadActiveBand = true;
        gsap.killTweensOf(p);
        p.top = 0;
        p.bot = 0;
        p.topSign = 0;
        p.botSign = 0;
      }
    });
    if (hadActiveBand) syncDarkBands();
  }, [syncDarkBands]);

  const cleanupHoverState = useCallback(() => {
    rowEnterTimersRef.current.forEach((timerId, idx) => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        rowEnterTimersRef.current[idx] = null;
      }
    });
    rowDarkProxiesRef.current.forEach((p) => gsap.killTweensOf(p));
  }, []);

  return {
    hoveredFilmRowRef,
    activeFilmRow,
    handleRowHoverEnter,
    handleRowHoverMove,
    handleRowHoverLeave,
    resetHoverBands,
    cleanupHoverState,
  };
}
