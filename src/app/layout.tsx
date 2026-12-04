import type { Metadata } from 'next';
import type { FC, PropsWithChildren } from 'react';
import { Suspense } from 'react';

import { LayoutClient } from './layoutClient';
import { getServerData } from '@/lib/getServerData';
import { openGraphDefaults, twitterDefaults } from '@/lib/metadataDefaults';
import { siteUrl } from '@/lib/siteUrl';
import { Provider } from '@/providers';
import { Bing } from '@/scripts/bing';
import { Brevo } from '@/scripts/brevo';
import { Facebook } from '@/scripts/facebook';
import { GoogleTag } from '@/scripts/googleTag';
import { LiveChat } from '@/scripts/liveChat';
import { OptInMonster } from '@/scripts/optInMonster';
import { Tiktok } from '@/scripts/tiktok';

import '../styles/app.scss';

export const metadata: Metadata = {
  title: { default: 'QC Wellness Studies', template: '%s - QC Wellness Studies' },
  metadataBase: new URL(siteUrl),
  openGraph: {
    ...openGraphDefaults,
    images: [ { url: '/placeholder.png', alt: 'the QC Wellness Studies logo' } ],
  },
  twitter: twitterDefaults,
};

const RootLayout: FC<PropsWithChildren> = async ({ children }) => {
  const { clientIp, userValues: storedUserValues } = await getServerData();
  const userValues = storedUserValues ?? undefined;

  return (
    <html lang="en" className="h-100" data-scroll-behavior="smooth">
      <head>
        {process.env.NEXT_PUBLIC_GOOGLE_TAG_ID && <GoogleTag id={process.env.NEXT_PUBLIC_GOOGLE_TAG_ID} userValues={userValues} />}
        {process.env.BREVO_CLIENT_KEY && <Brevo clientKey={process.env.BREVO_CLIENT_KEY} userValues={userValues} />}
        {process.env.NEXT_PUBLIC_FACEBOOK_ID && <Facebook id={process.env.NEXT_PUBLIC_FACEBOOK_ID} userValues={userValues} />}
        {process.env.NEXT_PUBLIC_TIKTOK_ID && <Tiktok id={process.env.NEXT_PUBLIC_TIKTOK_ID} />}
        {process.env.BING_ID && <Bing id={process.env.BING_ID} userValues={userValues} />}
        {process.env.NEXT_PUBLIC_LIVECHAT_LICENSE && <LiveChat group={process.env.NEXT_PUBLIC_LIVECHAT_GROUP_ID} license={process.env.NEXT_PUBLIC_LIVECHAT_LICENSE} userValues={userValues} />}
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Lato:300,400,700|Playfair+Display:400,700,900" />
      </head>
      <body className="d-flex flex-column h-100">
        <Provider userValues={userValues} clientIp={clientIp}>
          {children}
        </Provider>
        <OptInMonster />
        <Suspense><LayoutClient /></Suspense>
      </body>
    </html>
  );
};

export default RootLayout;
