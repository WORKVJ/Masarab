import NextImage, { type ImageProps } from 'next/image';
import { seoAlt } from '@/lib/imageSeo';

/** next/image with the SEO alt text of the client's image list (src/lib/imageAlt.json) filled in. */
export default function Image(props: ImageProps) {
  return <NextImage {...props} alt={seoAlt(props.src, props.alt)} />;
}
