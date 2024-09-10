import { Child } from '@/bus/child';
import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { getEventDate, showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch, useQueryRefresh } from '@/hooks';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

interface Props {
  id: number;
  onClose: () => void;
}

type ModalTypes =
  | 'actions'
  | 'form'
  | 'form_duplicate'
  | 'hosts'
  | 'note'
  | 'location'
  | 'subscription-limit';

export const useData = ({ id, onClose }: Props) => {
  const dispatch = useAppDispatch();

  const [modalType, setModalType] = useState<ModalTypes | ''>('');
  const [selectedChildren, setSelectedChildren] = useState<Child.Item[]>([]);
  const [_id, _setId] = useState<number>(id);
  const [isChildrenSet, setIsChildrenSet] = useState(false);

  const isLoading = useSelector(uiSelectors.getLoading('event_detail'));
  const detail = useSelector(eventSelectors.getDetail);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const isMine = useMemo(
    () => detail?.hostFamily === myFamily?.id,
    [myFamily, detail],
  );

  useEffect(() => {
    setIsChildrenSet(false);
  }, [id]);

  useQueryRefresh({
    fetcher: eventActions.fetchDetailAsync,
    params: useMemo(() => ({ id: _id }), [_id]),
    prefetch: () => {
      if (!id) {
        setSelectedChildren([]);
      }
    },
    isSkipQueryChecker: () => !id || !!modalType,
  });

  useEffect(() => {
    _setId(id);
    setIsChildrenSet(false);
  }, [id]);

  useEffect(() => {
    if (!detail?.viewed && detail?.id === id && !isMine) {
      dispatch(
        eventActions.updateItemAsync({
          id,
          data: {
            viewed: true,
          },
        }),
      );
    }
  }, [detail, isMine]);

  const accepted = useMemo(
    () =>
      myFamily
        ? detail?.guestKids?.filter(
            ({ familyId, status }) =>
              familyId === myFamily?.id && status === 'COMING',
          ) || null
        : null,
    [detail, myFamily],
  );

  useEffect(() => {
    dispatch(eventActions.clearDetail());
    setIsChildrenSet(false);
  }, [id]);

  useEffect(() => {
    if (!detail) return;

    if (!isChildrenSet && accepted) {
      setSelectedChildren(accepted);
      setIsChildrenSet(true);
    }
  }, [isChildrenSet, accepted, detail]);

  const onAccept = useActionMiddleware(async () => {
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
    setTimeout(() => {
      showToast({
        title: 'Your reply is sent to the host',
        type: 'info',
        props: {
          icon: 'funny_face',
          hasAdditionalMargin: true,
        },
      });
    }, 100);
  });

  const isUpdated = useMemo(() => {
    return !![...(accepted || []), ...selectedChildren].find(
      (item, index, arr) => {
        const result = arr.findIndex(
          ({ id }, _index) => _index !== index && id == item.id,
        );
        return result === -1;
      },
    );
  }, [selectedChildren, accepted]);

  return {
    onAccept,
    isLoading: isLoading && detail?.id !== id,
    detail,
    isMine,
    selectedChildren,
    setSelectedChildren,
    isUpdated,
    setId: _setId,
    modalType,
    setModalType,
    newId: _id,
  };
};
