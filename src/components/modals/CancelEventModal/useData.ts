import { Event, eventActions } from '@/bus/event';
import { CLOSE_MODAL_TIMEOUT } from '@/constants';
import { isApiError } from '@/guards';
import { showToast, sleep } from '@/helpers';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { useCallback, useState } from 'react';

interface Args {
  id?: number;
  date?: string;
  type?: Event.Types;
  onClose: () => void;
  onCloseParent: () => void;
  onGlobalClose: () => void;
}

export const useData = ({
  onClose,
  id,
  date,
  type,
  onGlobalClose,
  onCloseParent,
}: Args) => {
  const dispatch = useAppDispatch();
  const [note, setNote] = useState('');
  const [pendingCancelData, setPendingCancelData] =
    useState<Event.ReqCancelItem | null>(null);

  const onCancel = useActionMiddleware(async (data: Event.ReqCancelItem) => {
    const response = await dispatch(
      eventActions.cancelItemAsync(data),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'top',
      });
    }

    onClose();
    setNote('');

    await sleep(CLOSE_MODAL_TIMEOUT);
    onCloseParent();

    await sleep(CLOSE_MODAL_TIMEOUT);
    onGlobalClose();

    await sleep(100);

    showToast({
      title: 'Cancelation sent to your friends',
      type: 'info',
      props: { icon: 'funny_face', hasAdditionalMargin: true },
    });
  });

  const onPreCancel = useActionMiddleware(() => {
    if (id && date && type) {
      if (type === 'INVITE') {
        onCancel({ id, cancelNote: note, date, type });
        return;
      }
      setPendingCancelData({ id, cancelNote: note, date, type });
    }
  });

  const onCancelNotifyChoice = useCallback(
    (notifyFriends: boolean) => {
      if (!pendingCancelData) return;

      const data = notifyFriends
        ? pendingCancelData
        : { ...pendingCancelData, notifyFriends: false };

      setPendingCancelData(null);
      onCancel(data);
    },
    [pendingCancelData, onCancel],
  );

  const onCancelNotifyDismiss = () => setPendingCancelData(null);

  return {
    onPreCancel,
    pendingCancelData,
    onCancelNotifyChoice,
    onCancelNotifyDismiss,
    note,
    setNote,
  };
};
