import type { Metadata } from 'next';
import type { FC } from 'react';

import ThumbnailImage from './lady-plaid-dress-macbook-lap.png';
import { Contact } from '@/components/Contact';
import { openGraphDefaults } from '@/lib/metadataDefaults';

const title = 'Contact Us';
const description = "You can contact QC at any time by phone, email or live chat. Or, schedule a call with a student advisor and we'll call you!";
const canonical = '/contact';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    ...openGraphDefaults,
    url: canonical,
    title,
    description,
    images: [ { url: ThumbnailImage.src, alt: 'lady in a black and white checkered dress leaning back on the floor with her hands resting on a laptop' } ],
  },
};

const ContactPage: FC = () => (
  <>
    <section id="heroSection">
      <Contact />
    </section>
  </>
);

export default ContactPage;
