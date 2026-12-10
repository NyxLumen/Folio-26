import { PROJECTS_BY_ID } from './projects';
import { FILMSTRIP_ROW_CONFIGS, SELECTED_WORK_SLOTS } from './slots';
import type { SelectedWorkCardItem, WorkProject } from './types';

export * from './types';
export { PROJECTS_BY_ID, ALL_PROJECTS } from './projects';
export { SELECTED_WORK_SLOTS, FILMSTRIP_ROW_CONFIGS } from './slots';

/**
 * PLACEMENT MAP — Hotswap projects freely by moving IDs between arrays or reordering.
 *
 * - SELECTED_WORK_IDS: Up to 6 IDs mapped in order onto the 6 floating spatial slots.
 * - OTHER_WORK_IDS: Any number of IDs; automatically distributed round-robin across
 *   the 3 filmstrip rows (1st -> Row 1, 2nd -> Row 2, 3rd -> Row 3, 4th -> Row 1, ...).
 */
export const SELECTED_WORK_IDS: string[] = [
  'coca-cola',
  'iykyk',
  'rewind',
  'nodus-racing',
  'superbloom',
  'porte',
];

export const OTHER_WORK_IDS: string[] = [
  'crimson-ronin',
  'rise',
  'sandwave',
  'misty',
  'monolith',
];

function resolveProject(id: string): WorkProject | null {
  const project = PROJECTS_BY_ID[id];
  if (!project) {
    console.warn(`[works] Unknown project id "${id}" in placement map.`);
  }
  return project ?? null;
}

export const SELECTED_WORK_CARDS: SelectedWorkCardItem[] = SELECTED_WORK_IDS.slice(
  0,
  SELECTED_WORK_SLOTS.length
)
  .map((id, idx) => {
    const project = resolveProject(id);
    if (!project) return null;
    return {
      ...project,
      ...SELECTED_WORK_SLOTS[idx],
    };
  })
  .filter((item): item is SelectedWorkCardItem => item !== null);

export const CARD_FLY_OUT_TARGETS = SELECTED_WORK_SLOTS.map((slot) => slot.flyOut);

export const OTHER_WORKS_FILMSTRIP: WorkProject[] = OTHER_WORK_IDS.map(resolveProject).filter(
  (item): item is WorkProject => item !== null
);

export interface FilmstripRow {
  items: WorkProject[];
  direction: 1 | -1;
  speed: number;
}

/**
 * Round-robin allocation across the 3 filmstrip rows:
 * item 0 -> row 0, item 1 -> row 1, item 2 -> row 2, item 3 -> row 0, ...
 */
export const FILMSTRIP_ROWS: FilmstripRow[] = FILMSTRIP_ROW_CONFIGS.map((cfg, rowIdx) => ({
  ...cfg,
  items: OTHER_WORKS_FILMSTRIP.filter((_, itemIdx) => itemIdx % FILMSTRIP_ROW_CONFIGS.length === rowIdx),
}));
