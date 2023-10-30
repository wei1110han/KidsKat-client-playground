import { Child } from '@/bus/child';
import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

interface Props {
  id: number;
}

export const useData = ({ id }: Props) => {
  const dispatch = useAppDispatch();

  const [selectedChildren, setSelectedChildren] = useState<Child.Item[]>([]);

  const isLoading = useSelector(uiSelectors.getLoading('event_detail'));
  const detail = useSelector(eventSelectors.getDetail);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(eventActions.fetchDetailAsync({ id }));
    } else {
      setSelectedChildren([]);
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const isMine = useMemo(
    () => detail?.hostFamily === myFamily?.id,
    [myFamily, detail],
  );

  const onAccept = () => {
    if (!detail) return;
    const kidsIds = selectedChildren.map(({ id }) => id);

    dispatch(eventActions.acceptItemAsync({ kidsIds, id: detail.id }));
  };

  return {
    onAccept,
    isLoading,
    detail,
    isMine,
    selectedChildren,
    setSelectedChildren,
  };
};
