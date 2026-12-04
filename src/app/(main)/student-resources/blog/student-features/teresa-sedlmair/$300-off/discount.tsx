'use client';

import type { FC } from 'react';

import { useLocation } from '@/hooks/useLocation';
import { isGBPCountry } from '@/lib/functions';

export const Discount: FC = () => {
  const location = useLocation();
  const countryCode = location?.countryCode ?? 'US';
  const discount = isGBPCountry(countryCode) ? '£300' : '$300';

  return <>{discount}</>;
};
