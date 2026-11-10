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
  DEFAULT_PAUSE_MIN: 1300,
  DEFAULT_PAUSE_MAX: 1500,
  DEFAULT_HOLD_MIN: 680,
  DEFAULT_HOLD_MAX: 720,
};
