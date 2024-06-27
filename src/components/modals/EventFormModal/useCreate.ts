import { Event, eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { removeTimezone, showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import moment from 'moment-timezone';

const getDate = (date: Date, time: string) => {
  return moment(`${moment(date).utc().format('YYYY-MM-DD')}T${time}Z`)
    .add(new Date().getTimezoneOffset(), 'minutes')
    .toISOString();
};

export const useCreate = (onClose: (id: number) => void) => {
  const dispatch = useAppDispatch();

  const onCreate = async ({
    guestKids,
    date,
    capacity,
    emails,
    ...data
  }: Event.Form) => {
    const newData = {
      ...data,
      guestKids: guestKids.map(({ id }) => id),
      startDate: date.startDate.toISOString(),
      endDate: date.endDate.toISOString(),
      // emails: emails.map(({ value }) => value),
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

    onClose(0);
  };

  return { onCreate };
};
