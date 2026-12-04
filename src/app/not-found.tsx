import type { Metadata } from 'next';
import Link from 'next/link';
import type { FC } from 'react';

import { DefaultLayout } from '@/layouts/DefaultLayout';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

const NotFoundPage: FC = () => (
  <DefaultLayout>
    <section>
      <div className="container text-center">
        <div className="row">
          <div className="col-12 col-lg-10 offset-lg-1">
            <h1>Page Not Found</h1>
            <p className="lead">We're sorry&mdash;the page you're looking for doesn't exist.</p>
            <p>Try our <Link href="/" className="link-primary">homepage</Link> instead.</p>
          </div>
        </div>
      </div>
    </section>
  </DefaultLayout>
);

export default NotFoundPage;
