import type { FC } from 'react';

import { ActiveRoute } from '@/components/ActiveRoute';
import { Subnav } from '@/components/Subnav';

const ProfessionalCaregivingPreviewSubnav: FC = () => (
  <ActiveRoute path="/courses-and-tuition/professional-caregiving/preview">
    <Subnav
      heading="Professional Caregiver Course Preview"
      items={[
        { name: 'Curriculum', url: '#curriculum' },
        { name: 'Tuition', url: '#tuition' },
        { name: 'Support', url: '#support' },
        { name: 'Guarantee', url: '#guarantee' },
      ]}
    />
  </ActiveRoute>
);

export default ProfessionalCaregivingPreviewSubnav;
