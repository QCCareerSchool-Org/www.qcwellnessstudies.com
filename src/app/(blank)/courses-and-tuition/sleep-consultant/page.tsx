import type { FC } from 'react';

import { Content, sleepConsultantMetadata } from './content';
import { Subnav } from '@/components/Subnav';
import type { CourseCode } from '@/domain/courseCode';
import { DefaultLayout } from '@/layouts/DefaultLayout';
import { fetchPrice } from '@/lib/fetchPrice';
import { getServerData } from '@/lib/getServerData';

export const metadata = sleepConsultantMetadata;

const courses: CourseCode[] = [ 'sl' ];

const subNavItems = [
  { name: 'Tuition', url: '#paymentPlans' },
  { name: 'Course Outline', url: '#outline' },
  { name: 'Tutors', url: '#tutors' },
];

const Page: FC = async () => {
  const { countryCode, provinceCode } = await getServerData();
  const priceResult = await fetchPrice(courses, countryCode, provinceCode);
  const price = priceResult.success ? priceResult.value : null;

  return (
    <DefaultLayout secondaryNav={<Subnav heading="Infant Sleep Consultant Course" items={subNavItems} />}>
      <Content price={price} enrollPath="https://enroll.qcwellnessstudies.com" />
    </DefaultLayout>
  );
};

export default Page;
