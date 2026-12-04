import type { FC } from 'react';

import { ActiveRoute } from '@/components/ActiveRoute';
import { Subnav } from '@/components/Subnav';

const SkincareConsultantSubnav: FC = () => (
  <ActiveRoute path="/courses-and-tuition/skincare-consultant">
    <Subnav
      heading="Skincare Consultant Course"
      items={[
        { name: 'Tuition', url: '#paymentPlans' },
        { name: 'Course Outline', url: '#outline' },
        { name: 'Tutors', url: '#tutors' },
      ]}
    />
  </ActiveRoute>
);

export default SkincareConsultantSubnav;
