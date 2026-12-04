import type { FC } from 'react';

import { TermsLayout } from '@/layouts/TermsLayout';

const Layout: FC<LayoutProps<'/'>> = ({ children }) => <TermsLayout>{children}</TermsLayout>;

export default Layout;
