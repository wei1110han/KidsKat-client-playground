import {
  Event,
  eventActions,
  eventSelectors,
  InviteEventIcons,
} from '@/bus/event';
import { CLOSE_MODAL_TIMEOUT } from '@/constants';
import { useAppDispatch } from '@/hooks';
import { getDateObject, getFormDate } from './helpers';

import { useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { isApiError } from '@/guards';
import { showToast, sleep } from '@/helpers';

interface Args {
  onClose: (id: number) => void;
  onGlobalClose?: () => void;
  id?: number;
}

interface ConfirmModalState {
  type: ('location' | 'date')[];
  onSubmit: () => Promise<void>;
}

export const useUpdate = ({ onClose, onGlobalClose, id }: Args) => {
  const dispatch = useAppDispatch();

  const [confirmModalState, setConfirmModalState] =
    useState<ConfirmModalState>();
  const [pendingUpdateData, setPendingUpdateData] = useState<
    Event.ReqUpdateItem['data'] | null
  >(null);

  const detail = useSelector(eventSelectors.getDetail);
  const defaultValues = useMemo(() => {
    if (!detail) return null;

    return {
      date: getFormDate(detail.startDate, detail.endDate),
      guestKids: detail?.guestKids || [],
      hostKids: detail?.hostKids?.map(({ id: itemId }) => itemId) || [],
      location: detail.location?.trim(),
      note: detail.note,
      type: detail.type,
      capacity: detail.capacity || 0,
      eventIcon: detail?.eventIcon || InviteEventIcons.Occasions,
      emails: detail.eventEmailInvitations?.map(({ email, id: itemId }) => ({
        value: email,
        id: itemId,
      })),
    } as Event.Form;
  }, [detail]);

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(eventActions.clearDetail());
      dispatch(eventActions.fetchDetailAsync({ id }));
    }
  }, [id, dispatch]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const onUpdate = useCallback(
    async (data: Event.ReqUpdateItem['data']) => {
      if (!id) return;

      const response = await dispatch(
        eventActions.updateItemAsync({
          id,
          data,
        }),
      ).unwrap();

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          type: 'error',
          props: {
            icon: response.error.isInternalError ? 'dog' : 'excited_face',
          },
        });
      }

      onClose(response.event.id);

      if (data.notifyFriends !== false) {
        await sleep(CLOSE_MODAL_TIMEOUT);
        onGlobalClose?.();

        await sleep(CLOSE_MODAL_TIMEOUT);
        showToast({
          title: 'Update sent to your friends',
          type: 'info',
          props: {
            icon: 'funny_face',
            hasAdditionalMargin: true,
          },
        });
      }
    },
    [dispatch, id, onClose, onGlobalClose],
  );

  const onUpdateNotifyChoice = useCallback(
    (notifyFriends: boolean) => {
      if (!pendingUpdateData) return;

      const data = notifyFriends
        ? pendingUpdateData
        : { ...pendingUpdateData, notifyFriends: false };

      setPendingUpdateData(null);
      onUpdate(data);
    },
    [pendingUpdateData, onUpdate],
  );

  const onUpdateNotifyDismiss = () => setPendingUpdateData(null);

  const onPreUpdate = useCallback(
    ({ guestKids, date, capacity, emails, ...data }: Event.Form) => {
      if (!id || !defaultValues) return;

      const { date: _date, isDifferent } = getDateObject(
        defaultValues.date,
        date,
      );

      const newData: Event.ReqUpdateItem['data'] = {
        ...data,
        ..._date,
        guestKids: guestKids.map(({ id: itemId }) => itemId),
        invitationEmails: [
          ...new Set(emails.map((e) => e.value).filter(Boolean)),
        ],
      };

      const _data = capacity ? { ...newData, capacity: +capacity } : newData;

      const onSubmit = async () => {
        if (data.type === 'INVITE') {
          await onUpdate(_data);
          return;
        }

        setPendingUpdateData(_data);
      };

      if (!isDifferent && defaultValues.location === newData.location) {
        onSubmit();
        return;
      }

      setConfirmModalState({
        onSubmit,
        type: ['location', 'date'].filter((key) => {
          if (key === 'location') {
            return defaultValues.location !== newData.location;
          }

          if (key === 'date') {
            return isDifferent;
          }
        }) as ConfirmModalState['type'],
      });
    },
    [id, defaultValues, onUpdate],
  );

  return {
    onPreUpdate,
    defaultValues,
    setConfirmModalState,
    confirmModalState,
    pendingUpdateData,
    onUpdateNotifyChoice,
    onUpdateNotifyDismiss,
    detail,
  };
};
