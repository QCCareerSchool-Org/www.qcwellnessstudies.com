'use client';

import type { FC } from 'react';

import { openLiveChat as handleClick } from '@/lib/livechat';

export const ChatButton: FC = () => (
  <button onClick={handleClick} className="btn btn-secondary">Chat with a Student Advisor</button>
);
