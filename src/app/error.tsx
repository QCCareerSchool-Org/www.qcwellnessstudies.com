'use client';

import type { FC } from 'react';

import { ErrorPage } from '@/components/ErrorPage';

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorBoundaryPage: FC<Props> = () => (
  <section>
    <ErrorPage />
  </section>
);

export default ErrorBoundaryPage;
