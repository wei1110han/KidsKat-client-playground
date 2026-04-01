import { TypographyProps } from '@/components';
import { ReactNode } from 'react';

interface TourOptionInfo {
  text: string;
  type?: TypographyProps['type'];
  color?: string;
}

export interface TourOption {
  icon: ReactNode;
  info: TourOptionInfo[];
}
