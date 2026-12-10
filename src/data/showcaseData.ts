import type React from 'react';

export const SPACE_GROTESK_STYLE: React.CSSProperties = {
  fontFamily: "'Nohemi', sans-serif",
  fontWeight: 400,
  fontStyle: 'normal',
  letterSpacing: '-0.035em',
};

export const INSTRUMENT_BOLD_STYLE: React.CSSProperties = {
  fontFamily: "'Harmond', Georgia, serif",
  fontStyle: 'normal',
  fontWeight: 600,
  letterSpacing: '0.01em',
};

export const MANIFESTO_LINES = [
  {
    parts: [
      { text: 'ZERO', serif: true },
      { text: ' TEMPLATES,', serif: false },
    ],
  },
  {
    parts: [
      { text: 'NO ', serif: false },
      { text: 'BORING', serif: true },
      { text: ' SITES.', serif: false },
    ],
  },
  {
    parts: [
      { text: 'I BUILD ', serif: false },
      { text: 'FLAGSHIP', serif: true },
    ],
  },
  {
    parts: [
      { text: 'EXPERIENCES ', serif: false },
      { text: 'THAT', serif: true },
    ],
  },
  {
    parts: [
      { text: 'COMMAND ', serif: false },
      { text: 'ATTENTION', serif: true },
    ],
  },
  {
    parts: [
      { text: 'AND ', serif: false },
      { text: 'CONVERT', serif: true },
      { text: ' FAST.', serif: false },
    ],
  },
];

export const QUOTE_LINE_1 = 'I CRAFT IN MOTION\u00A0\u00A0\u00A0DESIGNED WITH OBSESSION\u00A0\u00A0\u00A0';
export const QUOTE_LINE_2 = 'BUILT TO CONVERT\u00A0\u00A0\u00A0ENGINEERED TO STAND OUT\u00A0\u00A0\u00A0';

export {
  CARD_FLY_OUT_TARGETS,
  FILMSTRIP_ROWS,
  OTHER_WORKS_FILMSTRIP,
  SELECTED_WORK_CARDS,
} from './works';
