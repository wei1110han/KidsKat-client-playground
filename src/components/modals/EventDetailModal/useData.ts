import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

interface Props {
  id: number;
}

export const useData = ({ id }: Props) => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('event_detail'));
  const detail = useSelector(eventSelectors.getDetail);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(eventActions.fetchDetailAsync({ id }));
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const isMine = useMemo(
    () => detail?.hostFamily === myFamily?.id,
    [myFamily, detail],
  );

  return { isLoading, detail, isMine };
};
