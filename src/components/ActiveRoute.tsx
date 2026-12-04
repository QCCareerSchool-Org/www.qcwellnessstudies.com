'use client';

import { usePathname } from 'next/navigation';
import type { FC, PropsWithChildren, ReactNode } from 'react';

interface Props {
  /** the URL path this content belongs to */
  path: string;
}

/**
 * Renders its children only while the current URL is `path`.
 *
 * On a client-side navigation, a parallel route slot without a page for the new URL keeps
 * showing its previous content. Wrapping slot content in this component hides it instead.
 */
export const ActiveRoute: FC<PropsWithChildren<Props>> = ({ path, children }): ReactNode => {
  const pathname = usePathname();
  return pathname === path ? children : null;
};
