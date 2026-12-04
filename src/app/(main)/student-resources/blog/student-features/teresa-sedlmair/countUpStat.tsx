'use client';

import { useIntersectionObserver } from '@davewelsh79/use-intersection-observer';
import type { FC, PropsWithChildren } from 'react';
import { useCountUp } from 'react-use-count-up';

interface Props {
  end: number;
  /** whether to stop observing after the first intersection */
  once?: boolean;
}

const duration = 2_000; // 2 seconds

export const CountUpStat: FC<PropsWithChildren<Props>> = ({ end, once, children }) => {
  const [ started, ref ] = useIntersectionObserver(once);
  const value = useCountUp({ start: 0, end, duration, started, easingFunction: 'easeOutCubic' });

  return (
    <div className="col-4" ref={ref}>
      <h3 className="h2 text-secondary">{value}+</h3>
      {children}
    </div>
  );
};
