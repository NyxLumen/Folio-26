import type { SelectedSlotConfig } from './types';

/**
 * 6 spatial & motion slots for the Selected Work stage.
 * Projects are mapped onto these slots by order in SELECTED_WORK_IDS,
 * keeping layout choreography decoupled from project content.
 */
export const SELECTED_WORK_SLOTS: SelectedSlotConfig[] = [
  {
    depth: 1.15,
    entryFrom: { x: '-55vw', y: '-15vh' },
    positionClass:
      'top-[9vh] left-[4vw] w-[44vw] sm:top-[11vh] sm:left-[4vw] sm:w-[30vw] max-w-[430px]',
    previewAspectClass: 'aspect-[16/9]',
    flyOut: { x: '-62vw', y: '-54vh', scale: 2.35, rot: -6 },
  },
  {
    depth: 1.4,
    entryFrom: { x: '5vw', y: '-45vh' },
    positionClass:
      'top-[28vh] left-[27vw] w-[46vw] sm:top-[11vh] sm:left-[42vw] sm:w-[24vw] max-w-[350px]',
    previewAspectClass: 'aspect-[5/3]',
    flyOut: { x: '4vw', y: '-65vh', scale: 2.55, rot: 3 },
  },
  {
    depth: 1.25,
    entryFrom: { x: '55vw', y: '-10vh' },
    positionClass:
      'top-[8.5vh] right-[4vw] w-[36vw] sm:top-[12vh] sm:right-[4vw] sm:w-[19vw] max-w-[270px]',
    previewAspectClass: 'aspect-[16/10]',
    flyOut: { x: '62vw', y: '-44vh', scale: 2.35, rot: 7 },
  },
  {
    depth: 1.1,
    entryFrom: { x: '-55vw', y: '12vh' },
    positionClass:
      'bottom-[28vh] left-[4vw] w-[50vw] sm:bottom-[23vh] sm:left-[3vw] sm:w-[30vw] max-w-[430px]',
    previewAspectClass: 'aspect-[21/9]',
    flyOut: { x: '-62vw', y: '44vh', scale: 2.3, rot: -5 },
  },
  {
    depth: 1.35,
    entryFrom: { x: '-5vw', y: '45vh' },
    positionClass:
      'bottom-[13vh] right-[4vw] w-[44vw] sm:bottom-[5vh] sm:left-[33vw] sm:right-auto sm:w-[25vw] max-w-[370px]',
    previewAspectClass: 'aspect-[16/9]',
    flyOut: { x: '-6vw', y: '64vh', scale: 2.5, rot: 4 },
  },
  {
    depth: 0.95,
    entryFrom: { x: '55vw', y: '20vh' },
    positionClass:
      'bottom-[5vh] left-[6vw] w-[44vw] sm:bottom-[10vh] sm:left-auto sm:right-[5vw] sm:w-[24vw] max-w-[340px]',
    previewAspectClass: 'aspect-[16/8]',
    flyOut: { x: '62vw', y: '54vh', scale: 2.25, rot: -6 },
  },
];

export const FILMSTRIP_ROW_CONFIGS: { direction: 1 | -1; speed: number }[] = [
  { direction: 1, speed: 0.022 },
  { direction: -1, speed: 0.028 },
  { direction: 1, speed: 0.024 },
];
