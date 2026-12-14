import IMAGE_ALT from './imageAlt.json';

const PHRASES: Record<string, string> = IMAGE_ALT;

/**
 * Alt text for a product photo: what the photo shows (the product name passed in) plus the SEO keyword
 * phrase the client chose for that image, e.g. "Alcohols – industrial chemical suppliers KSA".
 * Decorative images (alt="") stay empty, and nothing is added when the name already says it.
 */
export function seoAlt(src: unknown, alt: string): string {
  if (!alt || typeof src !== 'string') return alt;
  const phrase = PHRASES[src.split('?')[0]];
  if (!phrase || alt.toLowerCase().includes(phrase.toLowerCase())) return alt;
  return `${alt} – ${phrase}`;
}
