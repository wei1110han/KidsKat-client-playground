import { Event, eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';
import { useAppDispatch } from '@/store';
import { resetTimezone } from './helpers';

export const useCreate = (onClose: () => void) => {
  const dispatch = useAppDispatch();

  const onCreate = async ({
    guestKids,
    date,
    capacity,
    ...data
  }: Event.Form) => {
    const newData: any = {
      ...data,
      guestKids: guestKids.map(({ id }) => id),
      startDate: resetTimezone(date.date, date.startTime),
      endDate: resetTimezone(date.date, date.endTime),
    };

    const response = await dispatch(
      eventActions.createItemAsync(
        capacity ? { ...newData, capacity: +capacity } : newData,
      ),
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

  return { onCreate };
};
