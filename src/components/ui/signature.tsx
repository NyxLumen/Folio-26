"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import * as opentype from "opentype.js";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface SignatureProps {
  /** Text to generate signature for */
  text?: string;
  /** Color of the signature path */
  color?: string;
  /** Font size of the signature */
  fontSize?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Delay before animation starts in seconds */
  delay?: number;
  /** Additional CSS classes */
  className?: string;
  /** Only animate when in view */
  inView?: boolean;
  /** Only animate once */
  once?: boolean;
  /** Custom font URL to load */
  fontUrl?: string;
  /** Callback triggered when the signature finishes drawing */
  onComplete?: () => void;
}

export function Signature({
  text = "Signature",
  color = "currentColor",
  fontSize = 28,
  duration = 1.3,
  delay = 0,
  className,
  inView = false,
  once = true,
  fontUrl,
  onComplete,
}: SignatureProps) {
  const [paths, setPaths] = useState<string[]>([]);
  const [width, setWidth] = useState<number>(300);
  const svgRef = useRef<SVGSVGElement>(null);
  const maskPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const strokePathRefs = useRef<(SVGPathElement | null)[]>([]);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const height = fontSize * 3;
  const horizontalPadding = fontSize * 0.1;
  const topMargin = fontSize * 1.5;
  const baseline = topMargin;
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        let font: opentype.Font | undefined;
        const fontPaths = fontUrl
          ? [fontUrl, "/fonts/Lastoria/LastoriaBoldRegular.otf", "/LastoriaBoldRegular.otf"]
          : [
              "/fonts/Lastoria/LastoriaBoldRegular.otf",
              "/LastoriaBoldRegular.otf",
              "./LastoriaBoldRegular.otf",
            ];

        for (const path of fontPaths) {
          try {
            if (typeof fetch !== "undefined") {
              const res = await fetch(path);
              if (res.ok) {
                const buffer = await res.arrayBuffer();
                font = opentype.parse(buffer);
                break;
              }
            }
          } catch {
            // Try next path
          }
        }

        if (!font) {
          throw new Error("Font could not be loaded from any path");
        }

        let x = horizontalPadding;
        const newPaths: string[] = [];

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          const path = glyph.getPath(x, baseline, fontSize);
          newPaths.push(path.toPathData(3));

          const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm;
          x += advanceWidth * (fontSize / font.unitsPerEm);
        }

        if (!cancelled) {
          setPaths(newPaths);
          setWidth(x + horizontalPadding);
        }
      } catch (error) {
        console.error("Signature component font load error:", error);
        if (!cancelled) {
          setPaths([]);
          setWidth(text.length * fontSize * 0.6);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [text, fontSize, baseline, horizontalPadding, fontUrl]);

  // Animate mask & stroke paths with GSAP before first paint so full text never flashes
  useLayoutEffect(() => {
    if (paths.length === 0 || !svgRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const maskEls = maskPathRefs.current.slice(0, paths.length);
    const strokeEls = strokePathRefs.current.slice(0, paths.length);
    const allEls = [...maskEls, ...strokeEls].filter((el): el is SVGPathElement => el !== null);

    if (allEls.length === 0) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(allEls, { strokeDasharray: "none", strokeDashoffset: 0, opacity: 1 });
        onCompleteRef.current?.();
        return;
      }

      const pathLengths = new Map<SVGPathElement, number>();
      allEls.forEach((el) => {
        const len = Math.max(el.getTotalLength(), 1);
        pathLengths.set(el, len);
        gsap.set(el, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 0,
        });
      });

      const playAnimation = () => {
        const tl = gsap.timeline({
          onComplete: () => {
            onCompleteRef.current?.();
          },
        });

        paths.forEach((_, i) => {
          const startAt = delay + i * 0.09;
          const targets = [maskEls[i], strokeEls[i]].filter(
            (el): el is SVGPathElement => el !== null
          );

          targets.forEach((el) => {
            tl.to(
              el,
              {
                strokeDashoffset: 0,
                duration,
                ease: "power1.inOut",
              },
              startAt
            );
            tl.to(
              el,
              {
                opacity: 1,
                duration: 0.01,
              },
              startAt + 0.01
            );
          });
        });

        return tl;
      };

      if (!inView) {
        playAnimation();
        return;
      }

      let hasPlayed = false;
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting && (!once || !hasPlayed)) {
            hasPlayed = true;
            playAnimation();
            if (once) observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      if (svgRef.current) {
        observer.observe(svgRef.current);
      }

      return () => {
        observer.disconnect();
      };
    }, svgRef);

    return () => {
      ctx.revert();
    };
  }, [paths, delay, duration, inView, once]);

  return (
    <svg
      ref={svgRef}
      key={paths.length}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={cn("text-foreground overflow-visible", className)}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {paths.map((d, i) => (
            <path
              key={i}
              ref={(el) => {
                maskPathRefs.current[i] = el;
              }}
              d={d}
              stroke="white"
              strokeWidth={fontSize * 0.22}
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ opacity: 0 }}
            />
          ))}
        </mask>
      </defs>

      {paths.map((d, i) => (
        <path
          key={i}
          ref={(el) => {
            strokePathRefs.current[i] = el;
          }}
          d={d}
          stroke={color}
          strokeWidth={1.5}
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="butt"
          strokeLinejoin="round"
          style={{ opacity: 0 }}
        />
      ))}

      <g mask={`url(#${maskId})`}>
        {paths.map((d, i) => (
          <path key={i} d={d} fill={color} />
        ))}
      </g>
    </svg>
  );
}
