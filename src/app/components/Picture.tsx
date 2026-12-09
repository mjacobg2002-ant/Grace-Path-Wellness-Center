/**
 * Self-hosted responsive photo (AVIF → WebP → JPEG). Files are produced by
 * scripts/optimize-images.mjs into public/images/<name>-<width>.<ext>.
 * Credits: see the header of scripts/optimize-images.mjs.
 */
import type { CSSProperties } from 'react';

export const pictures = {
  'hero-lounge': { width: 2000, height: 1334 },
  'group-room': { width: 2000, height: 1333 },
  'quiet-window': { width: 2000, height: 1353 },
} as const;
export type PictureName = keyof typeof pictures;

export const PICTURE_WIDTHS = [640, 1280, 1920] as const;

export const srcSet = (name: PictureName, ext: 'avif' | 'webp' | 'jpg') =>
  PICTURE_WIDTHS.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');

export function Picture({
  name,
  alt,
  priority,
  sizes = '100vw',
  style,
}: {
  name: PictureName;
  /** Empty string for decorative photos. */
  alt: string;
  /** Above-the-fold hero: eager load with high fetch priority (and a preload in the route's links). */
  priority?: boolean;
  sizes?: string;
  style?: CSSProperties;
}) {
  const { width, height } = pictures[name];
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, 'webp')} sizes={sizes} />
      <img
        src={`/images/${name}-1280.jpg`}
        srcSet={srcSet(name, 'jpg')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        // React 18 does not know fetchPriority as a prop name; pass the DOM attribute.
        {...{ fetchpriority: priority ? 'high' : 'auto' }}
        style={style}
      />
    </picture>
  );
}

/** <link rel="preload"> descriptor for a hero picture (AVIF, the format modern browsers pick). */
export function heroPreload(name: PictureName) {
  return {
    rel: 'preload',
    as: 'image',
    type: 'image/avif',
    imageSrcSet: srcSet(name, 'avif'),
    imageSizes: '100vw',
    fetchPriority: 'high',
  } as const;
}
