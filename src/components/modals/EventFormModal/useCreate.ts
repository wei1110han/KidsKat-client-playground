import { Event, EVENT_TITLES, eventActions } from '@/bus/event';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';

export const useCreate = (onClose: (id: number) => void) => {
  const dispatch = useAppDispatch();

  const onCreate = async ({
    guestKids,
    date,
    capacity,
    emails,
    ...data
  }: Event.Form) => {
    const { location, ...rest } = data;
    const newData = {
      ...rest,
      ...(data.type !== 'AVAILABLE' && data.location && { location }),
      guestKids: guestKids.map(({ id }) => id),
      startDate: date.startDate.toISOString(),
      endDate: date.endDate.toISOString(),
      invitationEmails: [
        ...new Set(
          emails.filter(({ value }) => value).map(({ value }) => value),
        ),
      ],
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
        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });
    }

    onClose(0);
    setTimeout(() => {
      showToast({
        title:
          newData.type !== 'INVITE'
            ? `“${
                EVENT_TITLES[newData.type as Event.Types]
              }” shared with your friends`
            : `${
                EVENT_TITLES[newData.type as Event.Types]
              } sent! Your friends have been notified.`,
        type: 'info',
        props: {
          icon: 'funny_face',
          hasAdditionalMargin: true,
        },
      });
    }, 100);
  };

  return { onCreate };
};
