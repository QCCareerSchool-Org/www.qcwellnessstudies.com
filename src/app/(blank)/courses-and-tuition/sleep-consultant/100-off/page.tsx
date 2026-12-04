import type { FC } from 'react';

import { Content, sleepConsultantMetadata } from '../content';
import { DeadlineFunnelScript } from '@/components/DeadlineFunnelScript';
import type { CourseCode } from '@/domain/courseCode';
import { LandingPageLayout } from '@/layouts/LandingPageLayout';
import { fetchPrice } from '@/lib/fetchPrice';
import { getServerData } from '@/lib/getServerData';

export const metadata = sleepConsultantMetadata;

const courses: CourseCode[] = [ 'sl' ];

const Page: FC = async () => {
  const { countryCode, provinceCode } = await getServerData();
  const priceResult = await fetchPrice(courses, countryCode, provinceCode);
  const price = priceResult.success ? priceResult.value : null;

  return (
    <LandingPageLayout>
      <DeadlineFunnelScript />
      <Content price={price} enrollPath="https://enroll.qcwellnessstudies.com/100-off" />
    </LandingPageLayout>
  );
};

export default Page;
