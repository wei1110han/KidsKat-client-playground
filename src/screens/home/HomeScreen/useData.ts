import { eventActions, eventSelectors } from '@/bus/event';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch, useModalState, useQueryRefresh } from '@/hooks';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { familyActions, familySelectors } from '@/bus/family';
import { Invite, inviteActions } from '@/bus/invite';
import { dateActions } from '@/bus/date';
import moment from 'moment-timezone';
import { refreshSelectors } from '@/bus/refresh';
import { notificationSelectors } from '@/bus/notification';
import { groupEventsByDate } from '@/helpers';

const LIMIT = 5;

export const useData = () => {
  const dispatch = useAppDispatch();

  const [isExpanded, setIsExpanded] = useState(false);
  const [isEventsInView, setIsEventsInView] = useState(false);

  const isLoading = useSelector(
    uiSelectors.getLoadings(['event_by_day', 'new_event']),
  );

  const today = useSelector(refreshSelectors.getDate);
  const subItems = useSelector(eventSelectors.getSubItems);

  const newEvents = useSelector(eventSelectors.getNewItems);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const [active, setActive] = useState(today);
  const [isOpenedMenu, setIsOpenedMenu] = useModalState({
    defaultValue: false,
    close: () => false,
  });
  const [childId, setChildId] = useState<number | null>(null);

  const friendshipNotifications = useSelector(
    notificationSelectors.getFriendshipItems,
  );
  const family = useSelector(familySelectors.getMyDetail);

  const eventsByDate = useMemo(() => groupEventsByDate(subItems), [subItems]);

  useEffect(() => {
    setActive(today);
  }, [today]);

  useQueryRefresh({
    fetcher: eventActions.fetchNewItemsAsync,
    params: useMemo(
      () => ({
        offset: 0,
        limit: 1000000,
        myKidId: childId || undefined,
      }),
      [childId],
    ),
  });

  useQueryRefresh({
    fetcher: eventActions.fetchSubItemsAsync,
    params: useMemo(
      () => ({
        startDate: moment().utc().add(-2, 'day').format('YYYY-MM-DD'),
        endDate: moment().utc().add(8, 'day').format('YYYY-MM-DD'),
        myKidId: childId || undefined,
      }),
      [childId, today],
    ),
  });

  useQueryRefresh({
    fetcher: inviteActions.fetchItemsAsync,
    params: useMemo(
      () => ({
        type: 'incoming' as Invite.Types,
      }),
      [],
    ),
  });

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
    params: useMemo(() => ({}), []),
  });

  const child = useMemo(
    () => family?.kids?.find(({ id }) => id === childId),
    [family, childId],
  );

  useEffect(() => {
    dispatch(dateActions.saveHome(active));
  }, [active]);

  const _newEvents = useMemo(
    () =>
      newEvents
        ?.filter(event => !moment(new Date(event.startDate)).isBefore())
        .sort(
          (prev, curr) =>
            new Date(prev.startDate).getTime() -
            new Date(curr.startDate).getTime(),
        ),
    [newEvents],
  );

  return {
    active,
    setActive,
    isOpenedMenu,
    setIsOpenedMenu,
    childId,
    setChildId,
    newEvents: _newEvents,
    eventsByDate,
    isLoading,
    myFamily,
    child,
    friendshipNotifications,
    isExpanded,
    setIsExpanded,
    LIMIT,
    isEventsInView,
    setIsEventsInView,
  };
};
