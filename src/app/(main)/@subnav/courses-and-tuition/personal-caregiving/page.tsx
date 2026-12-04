import type { FC } from 'react';

import { ActiveRoute } from '@/components/ActiveRoute';
import { Subnav } from '@/components/Subnav';

const PersonalCaregivingSubnav: FC = () => (
  <ActiveRoute path="/courses-and-tuition/personal-caregiving">
    <Subnav
      heading="Personal Caregiving Course"
      items={[
        { name: 'Tuition', url: '#paymentPlans' },
        { name: 'Course Outline', url: '#outline' },
      ]}
    />
  </ActiveRoute>
);

export default PersonalCaregivingSubnav;
