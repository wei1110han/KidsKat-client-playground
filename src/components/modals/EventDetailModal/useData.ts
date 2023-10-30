import { Child } from '@/bus/child';
import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

interface Props {
  id: number;
  onClose: () => void;
}

export const useData = ({ id, onClose }: Props) => {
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

  const onAccept = async () => {
    if (!detail) return;
    const kidsIds = selectedChildren.map(({ id }) => id);

    const response = await dispatch(
      eventActions.acceptItemAsync({ kidsIds, id: detail.id }),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'top',
      });
    }

    onClose();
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
