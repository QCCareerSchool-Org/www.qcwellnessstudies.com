import type { FC, PropsWithChildren } from 'react';

import { TermsLayout } from '@/layouts/TermsLayout';

const Layout: FC<PropsWithChildren> = ({ children }) => <TermsLayout>{children}</TermsLayout>;

export default Layout;
