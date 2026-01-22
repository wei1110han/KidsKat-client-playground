import { Event, eventActions } from '@/bus/event';
import { CLOSE_MODAL_TIMEOUT } from '@/constants';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { useEffect, useRef, useState } from 'react';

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

  const timeoutRefs = useRef<number[]>([]);

  const clearAllTimeouts = () => {
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];
  };

  useEffect(() => {
    clearAllTimeouts();
  }, []);

  const onSubmit = useActionMiddleware(async () => {
    if (id && date && type) {
      const response = await dispatch(
        eventActions.cancelItemAsync({ id, cancelNote: note, date, type }),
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

      const t1 = setTimeout(() => {
        onCloseParent();

        const t2 = setTimeout(() => {
          onGlobalClose();

          const t3 = setTimeout(() => {
            showToast({
              title: 'Cancelation sent to your friends',
              type: 'info',
              props: { icon: 'funny_face', hasAdditionalMargin: true },
            });
          }, 100);

          timeoutRefs.current.push(t3);
        }, CLOSE_MODAL_TIMEOUT);

        timeoutRefs.current.push(t2);
      }, CLOSE_MODAL_TIMEOUT);

      timeoutRefs.current.push(t1);
    }
  });

  return { onSubmit, note, setNote };
};
