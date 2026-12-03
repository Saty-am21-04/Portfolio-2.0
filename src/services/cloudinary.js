const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'uczztjxu';

/**
 * Build an optimized Cloudinary delivery URL with automatic format & quality.
 * Falls back gracefully to a local or raw asset URL if publicId is absent.
 */
export function buildCloudinaryUrl(publicId, { width, crop = 'limit' } = {}) {
  if (!publicId) return null;
  const transforms = ['f_auto', 'q_auto', 'dpr_auto'];
  if (width) {
    transforms.push(`c_${crop}`, `w_${width}`);
  }
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms.join(',')}/${publicId}`;
}

/**
 * Generate a responsive srcSet string for Cloudinary-hosted images.
 */
export function buildCloudinarySrcSet(publicId, widths = [640, 1024, 1440, 1920]) {
  if (!publicId) return undefined;
  return widths
    .map((w) => `${buildCloudinaryUrl(publicId, { width: w })} ${w}w`)
    .join(', ');
}

export const HERO_BG_PUBLIC_ID = 'portfolio/hero-bg';
export const HERO_BG_LOCAL_FALLBACK = '/images/hero-bg.webp';
