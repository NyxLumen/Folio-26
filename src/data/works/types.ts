export interface WorkMediaAsset {
  type: 'image' | 'video';
  src: string;
  /** Optional fallback video source (e.g. MP4 fallback when primary src is WebM) */
  fallbackSrc?: string;
  /** Tailwind aspect ratio class matching the asset's natural dimensions, e.g. 'aspect-[16/9]' */
  aspectClass?: string;
  alt?: string;
  poster?: string;
  objectPosition?: string;
}

export interface WorkGalleryItem {
  media?: WorkMediaAsset;
  fallbackGradient?: string;
  caption?: string;
  /** Tailwind aspect class, e.g. 'aspect-[16/10]', 'aspect-[4/3]', 'aspect-[21/9]' */
  aspectClass?: string;
  /** Optional layout span: 'wide' spans full width (21:9 style), 'half' sits in 2-up grid, 'third' in 3-up grid */
  layout?: 'wide' | 'half' | 'third';
}

export interface WorkLinks {
  live?: string;
  repo?: string;
  prototype?: string;
  liveLabel?: string;
}

/**
 * Pure, placement-agnostic project definition.
 * Any WorkProject can be placed in Selected Work OR Other Works without modification.
 */
export interface WorkProject {
  id: string;
  kind: 'case-study' | 'quick-view';
  title: string;
  thesis: string;
  discipline: string;
  role: string;
  year: string;
  summary: string;
  challenge?: string;
  craft?: string;
  outcome?: string;
  stack: string[];
  cover?: WorkMediaAsset;
  accentGradient: string;
  secondaryGradient: string;
  gallery?: WorkGalleryItem[];
  links?: WorkLinks;
}

/**
 * Spatial & scroll-choreography configuration for one of the 6 Selected Work slots.
 */
export interface SelectedSlotConfig {
  depth: number;
  entryFrom: { x: string; y: string };
  positionClass: string;
  previewAspectClass: string;
  flyOut: { x: string; y: string; scale: number; rot: number };
}

export type SelectedWorkCardItem = WorkProject & SelectedSlotConfig;

/** Alias used by modal, filmstrip, and stage selection handlers */
export type WorkCardItem = WorkProject;
