/**
 * FOLIO 26 — Core Type Definitions
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  year: number | string;
  role?: string;
  summary?: string;
  thumbnail?: string;
  media?: {
    type: 'image' | 'video';
    url: string;
    alt?: string;
  }[];
  link?: string;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}
