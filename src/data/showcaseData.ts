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
      { text: 'REDEFINING', serif: true },
      { text: ' CRAFT,', serif: false },
    ],
  },
  {
    parts: [
      { text: 'OBSESSED WITH ', serif: false },
      { text: 'DETAIL', serif: true },
      { text: ',', serif: false },
    ],
  },
  {
    parts: [
      { text: 'BUILDING ', serif: false },
      { text: 'DIGITAL', serif: true },
      { text: ' WORLDS', serif: false },
    ],
  },
  {
    parts: [
      { text: 'THAT MOVE ', serif: false },
      { text: 'PEOPLE', serif: true },
      { text: '.', serif: false },
    ],
  },
  {
    parts: [
      { text: 'DESIGN & ', serif: false },
      { text: 'ENGINEERING', serif: true },
    ],
  },
  {
    parts: [
      { text: 'IN PURE ', serif: false },
      { text: 'HARMONY.', serif: false },
    ],
  },
];

export const QUOTE_LINE_1 = 'WE CRAFT IN MOTION\u00A0\u00A0\u00A0DESIGNED WITH OBSESSION\u00A0\u00A0\u00A0';
export const QUOTE_LINE_2 = 'EVERY PIXEL INTENTIONAL\u00A0\u00A0\u00A0BEYOND THE ORDINARY\u00A0\u00A0\u00A0';

export {
  CARD_FLY_OUT_TARGETS,
  FILMSTRIP_ROWS,
  OTHER_WORKS_FILMSTRIP,
  SELECTED_WORK_CARDS,
} from './works';
