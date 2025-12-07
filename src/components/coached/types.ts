import type { MockResult } from '@/lib/coached-data';

export type View = {
  name: 'home' | 'selectSource' | 'camera' | 'loading' | 'result' | 'history';
  data?: MockResult;
  from?: 'history' | 'camera' | 'upload';
};
