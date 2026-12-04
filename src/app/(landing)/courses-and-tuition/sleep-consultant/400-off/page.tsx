import type { Metadata } from 'next';
import type { FC } from 'react';

import { Content, sleepConsultantMetadata } from '@/app/(main)/courses-and-tuition/sleep-consultant/content';
import { SleepConsultantPromo } from '@/app/(main)/courses-and-tuition/sleep-consultant/sleepConsultantPromoSection/SleepConsultantPromo';
import { DeadlineFunnelScript } from '@/components/DeadlineFunnelScript';
import type { CourseCode } from '@/domain/courseCode';
import { fetchPrice } from '@/lib/fetchPrice';
import { getServerData } from '@/lib/getServerData';

export const metadata: Metadata = sleepConsultantMetadata;

const courses: CourseCode[] = [ 'sl' ];

const Page: FC = async () => {
  const { countryCode, provinceCode } = await getServerData();
  const priceResult = await fetchPrice(courses, countryCode, provinceCode);
  const price = priceResult.success ? priceResult.value : null;

  return (
    <>
      <DeadlineFunnelScript />
      <Content
        price={price}
        enrollPath="https://enroll.qcwellnessstudies.com/400-off"
        heroPromotion={(
          <SleepConsultantPromo
            countryCode={countryCode}
            discountAmount={400}
            enrollHref="https://enroll.qcwellnessstudies.com/400-off?c=sl"
          />
        )}
        guarantee={false}
      />
    </>
  );
};

export default Page;
