import { Event, eventActions, eventSelectors } from '@/bus/event';
import { useAppDispatch } from '@/hooks';
import { getDateObject, getFormDate } from './helpers';

import { useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import moment from 'moment-timezone';

interface Args {
  onClose: (id: number) => void;
  id?: number;
}

interface ConfirmModalState {
  type: ('location' | 'date')[];
  onSubmit: () => Promise<void>;
}

export const useUpdate = ({ onClose, id }: Args) => {
  const dispatch = useAppDispatch();

  const [confirmModalState, setConfirmModalState] =
    useState<ConfirmModalState>();

  const detail = useSelector(eventSelectors.getDetail);
  const defaultValues = useMemo(() => {
    if (!detail) return null;

    return {
      date: getFormDate(detail.startDate, detail.endDate),
      guestKids: detail?.guestKids || [],
      hostKids: detail?.hostKids?.map(({ id }) => id) || [],
      location: detail.location,
      note: detail.note,
      type: detail.type,
      capacity: detail.capacity || 0,
      eventIcon: detail?.eventIcon ?? 1,
      emails: detail.eventEmailInvitations?.map(({ email, id }) => ({
        value: email,
        id,
      })),
    } as Event.Form;
  }, [detail]);

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(eventActions.clearDetail());
      dispatch(eventActions.fetchDetailAsync({ id }));
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const update = async (data: Event.ReqUpdateItem['data']) => {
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
    setTimeout(() => {
      showToast({
        title: 'Update sent to your friends',
        type: 'info',
        props: {
          icon: 'funny_face',
        },
      });
    }, 100);
  };

  const onUpdate = async ({
    guestKids,
    date,
    capacity,
    emails,
    ...data
  }: Event.Form) => {
    if (!id || !defaultValues) return;

    const { date: _date, isDifferent } = getDateObject(
      defaultValues.date,
      date,
    );

    const newData: Event.ReqUpdateItem['data'] = {
      ...data,
      ..._date,
      guestKids: guestKids.map(({ id }) => id),
      invitationEmails: [
        ...new Set(
          emails.filter(({ value }) => value).map(({ value }) => value),
        ),
      ],
    };

    const _data = capacity ? { ...newData, capacity: +capacity } : newData;

    if (!isDifferent && defaultValues.location === newData.location) {
      return update(_data);
    }

    setConfirmModalState({
      onSubmit: () => update(_data),
      type: ['location', 'date'].filter(key => {
        if (key === 'location') {
          return defaultValues.location !== newData.location;
        }

        if (key === 'date') {
          return isDifferent;
        }
      }) as ConfirmModalState['type'],
    });
  };

  return {
    onUpdate,
    defaultValues,
    setConfirmModalState,
    confirmModalState,
    detail,
  };
};
