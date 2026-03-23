import { useCallback, useState } from 'react';
import { Event, EVENT_TITLES, eventActions } from '@/bus/event';
import { CLOSE_MODAL_TIMEOUT } from '@/constants';
import { isApiError } from '@/guards';
import { showToast, sleep } from '@/helpers';
import { useAppDispatch } from '@/hooks';

export const useCreate = (
  onClose: (id: number) => void,
  onGlobalClose?: () => void,
) => {
  const dispatch = useAppDispatch();
  const [pendingCreateData, setPendingCreateData] =
    useState<Event.ReqCreateItem | null>(null);

  const onCreate = useCallback(
    async (data: Event.ReqCreateItem) => {
      const response = await dispatch(
        eventActions.createItemAsync(data),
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

      if (data.notifyFriends !== false) {
        await sleep(CLOSE_MODAL_TIMEOUT);
        onGlobalClose?.();

        await sleep(CLOSE_MODAL_TIMEOUT);
        showToast({
          title:
            data.type !== 'INVITE'
              ? `"${
                  EVENT_TITLES[data.type as Event.Types]
                }" shared with your friends`
              : `${
                  EVENT_TITLES[data.type as Event.Types]
                } sent! Your friends have been notified.`,
          type: 'info',
          props: {
            icon: 'funny_face',
            hasAdditionalMargin: true,
          },
        });
      }
    },
    [dispatch, onClose, onGlobalClose],
  );

  const onPreCreate = useCallback(
    ({ guestKids, date, capacity, emails, ...data }: Event.Form) => {
      const { location, ...rest } = data;
      const invitationEmails = [
        ...new Set(emails.map((e) => e.value).filter(Boolean)),
      ];

      const newData: Event.ReqCreateItem = {
        ...rest,
        ...(data.type !== 'AVAILABLE' && data.location && { location }),
        guestKids: guestKids.map(({ id }) => id),
        startDate: date.startDate.toISOString(),
        endDate: date.endDate.toISOString(),
        invitationEmails,
        ...(capacity ? { capacity: +capacity } : {}),
      };

      if (newData.type === 'INVITE') {
        onCreate(newData);
        return;
      }

      setPendingCreateData(newData);
    },
    [onCreate],
  );

  const onCreateNotifyChoice = useCallback(
    (notifyFriends: boolean) => {
      if (!pendingCreateData) return;

      const data = notifyFriends
        ? pendingCreateData
        : { ...pendingCreateData, notifyFriends: false };

      setPendingCreateData(null);
      onCreate(data);
    },
    [pendingCreateData, onCreate],
  );

  const onCreateNotifyDismiss = () => setPendingCreateData(null);

  return {
    onPreCreate,
    pendingCreateData,
    onCreateNotifyChoice,
    onCreateNotifyDismiss,
  };
};
