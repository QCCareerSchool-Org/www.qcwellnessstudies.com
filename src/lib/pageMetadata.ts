import type { Metadata } from 'next';

const siteName = 'QC Wellness Studies';

interface Options {
  title: string;
  description: string;
  /** path relative to the site root, e.g. "/about" ("" or "/" for the home page) */
  canonical: string;
  image?: {
    src: string;
    alt: string;
  };
  twitterCardType?: 'summary' | 'summary_large_image';
  twitterCreator?: string;
  noIndex?: boolean;
}

/**
 * Builds a page's metadata (title, description, canonical URL, Open Graph and Twitter tags).
 *
 * The root layout's title template appends " - QC Wellness Studies", except when the title is the site name itself.
 */
export const pageMetadata = ({ title, description, canonical, image, twitterCardType, twitterCreator, noIndex }: Options): Metadata => {
  const url = canonical || '/';
  const images = [ { url: image?.src ?? '/placeholder.png', alt: image?.alt ?? 'the QC Wellness Studies logo' } ];

  return {
    title: title === siteName ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title, description, images, siteName },
    twitter: { card: twitterCardType ?? 'summary', site: '@qccareerschool', creator: twitterCreator, title, description, images },
    ...(noIndex ? { robots: { index: false } } : undefined),
  };
};
