import { Event, eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { useState } from 'react';

interface Args {
  id?: number;
  date?: string;
  type?: Event.Types;
  onClose: () => void;
  onGlobalClose: () => void;
}

export const useData = ({ onClose, id, date, type, onGlobalClose }: Args) => {
  const dispatch = useAppDispatch();

  const [note, setNote] = useState('');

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
      onGlobalClose();
      setNote('');
    }
  });

  return { onSubmit, note, setNote };
};
