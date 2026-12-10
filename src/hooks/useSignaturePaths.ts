import { useEffect, useState } from 'react';
import * as opentype from 'opentype.js';

interface SignaturePathsResult {
  sigPaths: string[];
  sigViewBoxWidth: number;
  sigHeight: number;
}

/**
 * Loads Lastoria glyph SVG paths via opentype.js for the scrubbed About signature stroke animation.
 */
export function useSignaturePaths(
  text = 'Aditya Sharma',
  fontUrl = '/fonts/Lastoria/LastoriaBoldRegular.otf',
  fontSize = 62
): SignaturePathsResult {
  const [sigPaths, setSigPaths] = useState<string[]>([]);
  const [sigViewBoxWidth, setSigViewBoxWidth] = useState(460);
  const sigHeight = fontSize * 2.4;

  useEffect(() => {
    let cancelled = false;

    async function loadSignature() {
      try {
        const res = await fetch(fontUrl);
        if (!res.ok) return;
        const buffer = await res.arrayBuffer();
        const font = opentype.parse(buffer);
        let x = 8;
        const baseline = fontSize * 1.45;
        const paths: string[] = [];

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          const p = glyph.getPath(x, baseline, fontSize);
          paths.push(p.toPathData(3));
          const advance = glyph.advanceWidth ?? font.unitsPerEm;
          x += advance * (fontSize / font.unitsPerEm);
        }

        if (!cancelled) {
          setSigPaths(paths);
          setSigViewBoxWidth(x + 12);
        }
      } catch {
        // Fallback silently
      }
    }

    loadSignature();
    return () => {
      cancelled = true;
    };
  }, [text, fontUrl, fontSize]);

  return { sigPaths, sigViewBoxWidth, sigHeight };
}
