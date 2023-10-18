import { Event, eventActions, eventSelectors } from '@/bus/event';
import { useAppDispatch } from '@/store';
import { getDateObject } from './helpers';

import { useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';

interface Args {
  onClose: () => void;
  id?: number;
}

interface ConfirmModalState {
  visible: true;
  onSubmit: () => Promise<void>;
}

const getDate = (start: string, end: string) => {
  const [date, startTime] = start.split('T');
  const [_, endTime] = end.split('T');

  return {
    date,
    startTime: startTime.split('.')[0],
    endTime: endTime.split('.')[0],
  };
};

export const useUpdate = ({ onClose, id }: Args) => {
  const dispatch = useAppDispatch();

  const [confirmModalState, setConfirmModalState] =
    useState<ConfirmModalState>();

  const detail = useSelector(eventSelectors.getDetail);
  const defaultValues = useMemo(() => {
    if (!detail) return null;

    return {
      date: getDate(detail.startDate, detail.endDate),
      guestKids: detail.guestKids,
      hostKids: detail.hostKids?.map(({ id }) => id),
      location: detail.location,
      note: detail.note,
      type: detail.type,
      capacity: detail.capacity || 0,
    } as Event.Form;
  }, [detail]);

  const bootstrap = useCallback(() => {
    if (id) {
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
      console.log(response.error);
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'top',
      });
    }

    onClose();
  };

  const onUpdate = async ({
    guestKids,
    date,
    capacity,
    ...data
  }: Event.Form) => {
    if (!id || !defaultValues) return;
    const oldKids = [...defaultValues?.guestKids];
    const transformedGuestKids: Event.GuestKid[] = [];

    guestKids.forEach(({ id }) => {
      const index = oldKids.findIndex(child => child.id === id);
      if (index === -1) {
        return transformedGuestKids.push({ id });
      }

      oldKids.splice(index, 1);
    });

    const { date: _date, isDifferent } = getDateObject(
      defaultValues.date,
      date,
    );

    const newData: Event.ReqUpdateItem['data'] = {
      ...data,
      ..._date,
      guestKids: [
        ...transformedGuestKids,
        ...oldKids.map(({ id }) => ({ id, forRemoving: true })),
      ],
    };

    const _data = capacity ? { ...newData, capacity: +capacity } : newData;

    if (!isDifferent) {
      return update(_data);
    }

    setConfirmModalState({ onSubmit: () => update(_data), visible: true });
  };

  return { onUpdate, defaultValues, confirmModalState, setConfirmModalState };
};
