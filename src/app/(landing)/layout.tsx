import type { FC, PropsWithChildren } from 'react';

import { LandingPageLayout } from '@/layouts/LandingPageLayout';

const Layout: FC<PropsWithChildren> = ({ children }) => <LandingPageLayout>{children}</LandingPageLayout>;

export default Layout;
