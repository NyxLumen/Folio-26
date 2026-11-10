"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import * as opentype from "opentype.js";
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
  const height = fontSize * 3;
  const horizontalPadding = fontSize * 0.1;
  const topMargin = fontSize * 1.5;
  const baseline = topMargin;
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    async function load() {
      try {
        let font: any;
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
              const res = await fetch(path as string);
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

        setPaths(newPaths);
        setWidth(x + horizontalPadding);
      } catch (error) {
        console.error("Signature component font load error:", error);
        setPaths([]);
        setWidth(text.length * fontSize * 0.6);
      }
    }

    load();
  }, [text, fontSize, baseline, horizontalPadding, fontUrl]);

  // Trigger completion callback after signature finishes drawing
  useEffect(() => {
    if (paths.length > 0 && onComplete) {
      const stagger = 0.09;
      const totalTimeMs = (delay + (paths.length - 1) * stagger + duration) * 1000;
      const timer = setTimeout(() => {
        onComplete();
      }, totalTimeMs);
      return () => clearTimeout(timer);
    }
  }, [paths.length, delay, duration, onComplete]);

  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  return (
    <motion.svg
      key={paths.length}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={cn("text-foreground overflow-visible", className)}
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={inView ? undefined : "visible"}
      viewport={{ once }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="white"
              strokeWidth={fontSize * 0.22}
              fill="none"
              variants={variants}
              transition={{
                pathLength: {
                  delay: delay + i * 0.09,
                  duration,
                  ease: "easeInOut",
                },
                opacity: {
                  delay: delay + i * 0.09 + 0.01,
                  duration: 0.01,
                },
              }}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </mask>
      </defs>

      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={color}
          strokeWidth={1.5}
          fill="none"
          variants={variants}
          transition={{
            pathLength: {
              delay: delay + i * 0.09,
              duration,
              ease: "easeInOut",
            },
            opacity: {
              delay: delay + i * 0.09 + 0.01,
              duration: 0.01,
            },
          }}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />
      ))}

      <g mask={`url(#${maskId})`}>
        {paths.map((d, i) => (
          <path key={i} d={d} fill={color} />
        ))}
      </g>
    </motion.svg>
  );
}
