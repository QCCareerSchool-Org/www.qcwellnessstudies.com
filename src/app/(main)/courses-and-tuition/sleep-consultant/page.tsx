import type { Metadata } from 'next';
import type { FC } from 'react';

import { Content, sleepConsultantMetadata } from './content';
import type { CourseCode } from '@/domain/courseCode';
import { fetchPrice } from '@/lib/fetchPrice';
import { getServerData } from '@/lib/getServerData';

export const metadata: Metadata = sleepConsultantMetadata;

const courses: CourseCode[] = [ 'sl' ];

const Page: FC = async () => {
  const { countryCode, provinceCode } = await getServerData();
  const priceResult = await fetchPrice(courses, countryCode, provinceCode);
  const price = priceResult.success ? priceResult.value : null;

  return <Content price={price} enrollPath="https://enroll.qcwellnessstudies.com" />;
};

export default Page;
