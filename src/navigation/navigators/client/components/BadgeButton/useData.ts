import { notificationSelectors } from '@/bus/notification';
import { NotificationCountType } from '@/types';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

interface Args {
  type: NotificationCountType;
}

export const useData = ({ type }: Args) => {
  const mainNotifications = useSelector(notificationSelectors.getGeneralItems);
  const friendshipNotification = useSelector(
    notificationSelectors.getFriendshipItems,
  );

  const formatCount = (val: number) => (val > 99 ? '99+' : val);

  const counts = useMemo(
    () => ({
      general: formatCount(mainNotifications.length),
      friends: formatCount(friendshipNotification.length),
      total: formatCount(
        mainNotifications.length + friendshipNotification.length,
      ),
    }),
    [mainNotifications.length, friendshipNotification.length],
  );

  return { count: counts[type] };
};
