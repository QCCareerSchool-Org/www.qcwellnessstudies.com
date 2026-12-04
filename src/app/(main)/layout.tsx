import type { FC } from 'react';

import { DefaultLayout } from '@/layouts/DefaultLayout';

/** The subnav slot renders under the header for pages that define one in @subnav */
const MainLayout: FC<LayoutProps<'/'>> = ({ children, subnav }) => (
  <DefaultLayout secondaryNav={subnav}>{children}</DefaultLayout>
);

export default MainLayout;
