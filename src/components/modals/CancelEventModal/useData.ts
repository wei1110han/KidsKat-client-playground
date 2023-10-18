import { eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';
import { useAppDispatch } from '@/store';
import { useState } from 'react';

interface Args {
  id?: number;
  onClose: () => void;
}

export const useData = ({ onClose, id }: Args) => {
  const dispatch = useAppDispatch();

  const [note, setNote] = useState('');

  const onSubmit = async () => {
    if (id) {
      const response = await dispatch(
        eventActions.cancelItemAsync({ id, note }),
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
    }
  };

  return { onSubmit, note, setNote };
};
