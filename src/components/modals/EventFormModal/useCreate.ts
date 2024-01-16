import { Event, eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { removeTimezone, showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import moment from 'moment-timezone';

export const useCreate = (onClose: () => void) => {
  const dispatch = useAppDispatch();

  const onCreate = async ({
    guestKids,
    date,
    capacity,
    ...data
  }: Event.Form) => {
    const newData = {
      ...data,
      guestKids: guestKids.map(({ id }) => id),
      startDate: removeTimezone(
        new Date(`${date.date}T${date.startTime}Z`),
      ).toISOString(),
      endDate: removeTimezone(
        new Date(`${date.date}T${date.endTime}Z`),
      ).toISOString(),
    };

    console.log(newData, new Date().getTimezoneOffset() / 60);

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
