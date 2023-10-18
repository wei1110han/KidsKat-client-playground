import { Event, eventActions } from '@/bus/event';
import { useAppDispatch } from '@/store';
import { resetTimezone } from './helpers';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';

interface Args {
  onClose: () => void;
  id?: number;
}

export const useUpdate = ({ onClose, id }: Args) => {
  const dispatch = useAppDispatch();

  const onUpdate = async ({
    guestKids,
    date,
    capacity,
    ...data
  }: Event.Form) => {
    if (!id) return;
    const newData: any = {
      ...data,
      guestKids: guestKids.map(({ id }) => id),
      startDate: resetTimezone(date.date, date.startTime),
      endDate: resetTimezone(date.date, date.endTime),
    };

    const response = await dispatch(
      eventActions.updateItemAsync({
        id,
        data: capacity ? { ...newData, capacity: +capacity } : newData,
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

  return { onUpdate };
};
