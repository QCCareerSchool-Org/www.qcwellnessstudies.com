'use client';

import type { FC, MouseEventHandler } from 'react';

export const PrintLink: FC = () => {
  const handleClick: MouseEventHandler<HTMLAnchorElement> = e => {
    e.preventDefault();
    window.print();
  };

  return <a onClick={handleClick} href="#">Print This Page</a>;
};
