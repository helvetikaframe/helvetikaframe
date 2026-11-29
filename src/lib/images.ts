import type { ImageMetadata } from 'astro';
import hero from '../assets/images/hero.jpg';
import switzerland from '../assets/images/switzerland.jpg';
import studioLight from '../assets/images/studio-light.jpg';
import archive from '../assets/images/archive.jpg';
import claraCampoamor from '../assets/images/productions/clara-campoamor.jpg';

export const siteImages = {
  hero,
  switzerland,
  studioLight,
  archive,
} as const;

const productionCovers: Record<string, ImageMetadata> = {
  'clara-campoamor-legacy': claraCampoamor,
};

export function getProductionCover(slug: string): ImageMetadata {
  return productionCovers[slug] ?? archive;
}
