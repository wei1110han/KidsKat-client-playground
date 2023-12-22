import { Event } from '@/bus/event';
import { yupResolver } from '@hookform/resolvers/yup';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useCreate } from './useCreate';
import { useUpdate } from './useUpdate';

import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { dateSelectors } from '@/bus/date';

import { Routes } from '@/navigation/helpers/Routes';
import { getCurrentRoute } from '@/navigation/helpers/RootNavigator';

const getDate = (selectedDate: string) => {
  let dateObject = new Date(
    `${selectedDate || new Date().toISOString().split('T')[0]}T15:00:00`,
  );

  if (isNaN(+dateObject)) {
    dateObject = new Date();
  }

  const [date, startTime] = dateObject.toISOString().split('T');
  dateObject.setHours(dateObject.getHours() + 2);

  const [_, endTime] = dateObject.toISOString().split('T');

  return { date: dateObject.toISOString().split('T')[0], startTime, endTime };
};

interface Args {
  visible: boolean;
  onClose: () => void;
  id?: number;
}

export const useData = ({ onClose, visible, id }: Args) => {
  const [step, setStep] = useState(0);
  const dateFromCalendar = useSelector(dateSelectors.getCalendar);
  const dateFromHome = useSelector(dateSelectors.getHome);

  const isLoading = useSelector(uiSelectors.getLoading('event_actions'));

  const selectedDate = useMemo(() => {
    const currentRoute = getCurrentRoute();

    if (currentRoute === Routes.HOME) return dateFromHome;
    if (currentRoute === Routes.CALENDAR) return dateFromCalendar;

    return '';
  }, [visible, dateFromCalendar, dateFromHome]);

  const { date, endTime, startTime } = useMemo(
    () => getDate(selectedDate),
    [selectedDate],
  );

  const { onCreate } = useCreate(onClose);
  const { onUpdate, defaultValues, confirmModalState, setConfirmModalState } =
    useUpdate({ onClose, id });

  const DEFAULT_VALUES: Event.Form = {
    type: '',
    location: '',
    date: {
      date,
      startTime: startTime.split('.')[0],
      endTime: endTime.split('.')[0],
    },
    capacity: 9,
    note: '',
    hostKids: [],
    guestKids: [],
  };

  const {
    control,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm<Event.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const setDefault = () => {
    reset(id ? defaultValues || DEFAULT_VALUES : DEFAULT_VALUES);
  };

  useEffect(() => {
    if (visible) {
      setDefault();
    }
  }, [visible, defaultValues, id]);

  useEffect(() => {
    setStep(visible ? (id ? 2 : 1) : 0);
  }, [visible, id]);

  return {
    isLoading,
    control,
    onSubmit: handleSubmit(id ? onUpdate : onCreate),
    isValid: !Object.keys(errors).length,
    confirmModalState,
    setConfirmModalState,
    reset,
    step,
    setStep,
    setDefault,
    handleSubmit,
  };
};
