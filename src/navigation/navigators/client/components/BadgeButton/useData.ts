import { notificationSelectors } from '@/bus/notification';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const notifications = useSelector(notificationSelectors.getGeneralItems);

  const count = useMemo(
    () => (notifications.length > 99 ? '99+' : notifications.length),
    [notifications],
  );

  return { count };
};
