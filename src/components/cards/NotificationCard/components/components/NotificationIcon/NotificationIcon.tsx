import { HomeScreenTabs } from '@/types';
import { ICON_MAP } from '@/constants';
import { Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';

interface Props {
  type: HomeScreenTabs | undefined;
  status: Event.Statuses | undefined;
}

export const NotificationIcon = ({ type, status }: Props) => {
  if (!type) return null;

  const data = ICON_MAP[type];

  if (!data) return null;

  const { Icon, color } = data;
  const iconColor = status === 'CANCELED' ? palette.background.disabled : color;

  return <Icon color={iconColor} />;
};
