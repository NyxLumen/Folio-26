/**
 * FOLIO 26 — Kinetic Typography Interruption Configurations
 */

export interface InterruptionEvent {
  indices: number[];
  holdMs: number;
  pauseMs: number;
}

export const HERO_INTERRUPTION_CONFIG = {
  ACCENT_COLOR: '#F00038',
  PRIMARY_FONT: 'Bebas Neue',
  INTERRUPT_FONT: 'Petit Formal Script',
  DEFAULT_PAUSE_MIN: 2200,
  DEFAULT_PAUSE_MAX: 3800,
  DEFAULT_HOLD_MIN: 190,
  DEFAULT_HOLD_MAX: 260,
};
