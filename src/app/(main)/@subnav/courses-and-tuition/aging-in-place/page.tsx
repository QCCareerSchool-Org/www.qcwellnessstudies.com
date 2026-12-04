import type { FC } from 'react';

import { ActiveRoute } from '@/components/ActiveRoute';
import { Subnav } from '@/components/Subnav';

const AgingInPlaceSubnav: FC = () => (
  <ActiveRoute path="/courses-and-tuition/aging-in-place">
    <Subnav
      heading="Aging in Place Design Course"
      items={[
        { name: 'Tuition', url: '#paymentPlans' },
        { name: 'Course Outline', url: '#outline' },
        { name: 'Tutors', url: '#tutors' },
      ]}
    />
  </ActiveRoute>
);

export default AgingInPlaceSubnav;
