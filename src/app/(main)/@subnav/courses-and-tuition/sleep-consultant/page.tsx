import type { FC } from 'react';

import { ActiveRoute } from '@/components/ActiveRoute';
import { Subnav } from '@/components/Subnav';

const SleepConsultantSubnav: FC = () => (
  <ActiveRoute path="/courses-and-tuition/sleep-consultant">
    <Subnav
      heading="Infant Sleep Consultant Course"
      items={[
        { name: 'Tuition', url: '#paymentPlans' },
        { name: 'Course Outline', url: '#outline' },
        { name: 'Tutors', url: '#tutors' },
      ]}
    />
  </ActiveRoute>
);

export default SleepConsultantSubnav;
