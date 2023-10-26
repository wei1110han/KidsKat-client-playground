import { EVENT_TITLES, Event, eventActions, eventSelectors } from '@/bus/event';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

type Type = [Event.Types, string];

export const useData = () => {
  const dispatch = useAppDispatch();
  const [type, setType] = useState<Type>(
    Object.entries(EVENT_TITLES)[0] as Type,
  );

  const items = useSelector(eventSelectors.getLastItemsByType(type[0]));
  const isLoading = useSelector(uiSelectors.getLoading('event'));

  const bootstrap = useCallback(() => {
    dispatch(eventActions.fetchLastItemsAsync({ type: type[0] as Type[0] }));
  }, [type]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { type, setType, isLoading, items };
};
