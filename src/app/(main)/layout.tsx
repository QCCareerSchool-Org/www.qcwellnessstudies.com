import type { FC } from 'react';

import { DefaultLayout } from '@/layouts/DefaultLayout';

const MainLayout: FC<LayoutProps<'/'>> = ({ children }) => <DefaultLayout>{children}</DefaultLayout>;

export default MainLayout;
