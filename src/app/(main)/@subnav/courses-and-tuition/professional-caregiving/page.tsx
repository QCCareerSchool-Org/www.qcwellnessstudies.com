import type { FC } from 'react';

import { ActiveRoute } from '@/components/ActiveRoute';
import { Subnav } from '@/components/Subnav';

const ProfessionalCaregivingSubnav: FC = () => (
  <ActiveRoute path="/courses-and-tuition/professional-caregiving">
    <Subnav
      heading="Caregiver Course"
      items={[
        { name: 'Tuition', url: '#paymentPlans' },
        { name: 'Course Outline', url: '#outline' },
        { name: 'Tutors', url: '#tutors' },
      ]}
    />
  </ActiveRoute>
);

export default ProfessionalCaregivingSubnav;
