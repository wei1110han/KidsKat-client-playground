import { Child } from '@/bus/child';
import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { getEventDate, showToast } from '@/helpers';
import { useAppDispatch, useQueryRefresh } from '@/hooks';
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

  useQueryRefresh({
    fetcher: eventActions.fetchDetailAsync,
    params: useMemo(() => ({ id }), []),
    prefetch: () => {
      dispatch(eventActions.clearDetail());

      if (!id) {
        setSelectedChildren([]);
      }
    },
  });

  const bootstrap = useCallback(async () => {
    if (id) {
      dispatch(eventActions.clearDetail());
      const response = await dispatch(
        eventActions.fetchDetailAsync({ id }),
      ).unwrap();

      if (isApiError(response) || !response) {
        onClose();
      }
    } else {
      setSelectedChildren([]);
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const accepted = useMemo(
    () =>
      detail?.guestKids?.filter(
        ({ familyId, status }) =>
          familyId === myFamily?.id && status === 'COMING',
      ) || [],
    [detail],
  );

  useEffect(() => {
    setSelectedChildren(accepted);
  }, [detail, myFamily]);

  const isMine = useMemo(
    () => detail?.hostFamily === myFamily?.id,
    [myFamily, detail],
  );

  const onAccept = async () => {
    if (!detail) return;
    const comingKids = selectedChildren.map(({ id }) => id);
    const noReplyKids = (detail?.guestKids || [])
      .filter(
        ({ familyId, id }) =>
          familyId === myFamily?.id && !comingKids.includes(id),
      )
      .map(({ id }) => id);

    const response = await dispatch(
      eventActions.acceptItemAsync({
        comingKids,
        noReplyKids,

        id: detail.id,
        date: getEventDate(detail),
        type: detail.type,
      }),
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

  const isUpdated = useMemo(() => {
    return !![...accepted, ...selectedChildren].find((item, index, arr) => {
      const result = arr.findIndex(
        ({ id }, _index) => _index !== index && id == item.id,
      );
      return result === -1;
    });
  }, [selectedChildren, accepted]);

  return {
    onAccept,
    isLoading,
    detail,
    isMine,
    selectedChildren,
    setSelectedChildren,
    isUpdated,
  };
};
