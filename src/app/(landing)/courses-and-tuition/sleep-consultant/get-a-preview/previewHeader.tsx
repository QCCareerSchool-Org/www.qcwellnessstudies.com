'use client';

import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import type { FC } from 'react';

import DownloadIcon from '@/components/download.svg';
import { Header } from '@/components/Header';

export const PreviewHeader: FC = () => {
  const handleButtonClick = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Header
      nav={false}
      onButtonOnClick={handleButtonClick}
      buttonContent={<><span className="text-light" style={{ marginRight: '10px' }}><Image src={DownloadIcon as StaticImageData} alt="" /></span>Get the Course Preview</>}
    />
  );
};
