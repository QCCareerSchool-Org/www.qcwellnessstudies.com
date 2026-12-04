import type { FC } from 'react';

import { MinimalLayout } from '@/layouts/MimimalLayout';

/** The subnav slot renders under the header for pages that define one in @subnav */
const Layout: FC<LayoutProps<'/'>> = ({ children, subnav }) => (
  <MinimalLayout secondaryNav={subnav}>{children}</MinimalLayout>
);

export default Layout;
