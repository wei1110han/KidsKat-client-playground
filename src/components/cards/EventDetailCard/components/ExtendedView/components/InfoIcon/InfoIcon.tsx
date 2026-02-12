import { FC } from 'react';
import { INFO_ICONS } from './constants';
import palette from '@/themes/palettes/light.palette';

interface Props {
  name: keyof typeof INFO_ICONS;
}

export const InfoIcon: FC<Props> = ({ name }) => {
  const Icon = INFO_ICONS[name];

  return <Icon width={18} height={18} color={palette.text.tertiary} />;
};
