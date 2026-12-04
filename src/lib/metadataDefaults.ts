import type { Metadata } from 'next';

/**
 * Site-wide Open Graph and Twitter values
 *
 * The root layout uses these as defaults. Next merges metadata shallowly, so a page that sets its own
 * `openGraph` or `twitter` replaces the root's and must spread these back in.
 */
export const openGraphDefaults = {
  type: 'website',
  siteName: 'QC Wellness Studies',
} as const satisfies Metadata['openGraph'];

export const twitterDefaults = {
  site: '@qccareerschool',
} as const satisfies Metadata['twitter'];
