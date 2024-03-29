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
import moment from 'moment';

const START_TIME = '13:00:00';
const END_TIME = '15:00:00';

const getDate = (selectedDate: string) => {
  const currentDate = moment(selectedDate) || moment();
  const startTime = moment(
    `${currentDate.format('YYYY-MM-DD')}T${START_TIME}Z`,
  ).isBefore(moment())
    ? moment().add(10, 'minute').format('HH:mm:ss')
    : START_TIME;
  const endTime = moment(
    `${currentDate.format('YYYY-MM-DD')}T${END_TIME}Z`,
  ).isBefore(moment())
    ? moment().add(10, 'minute').format('HH:mm:ss')
    : END_TIME;

  return {
    date: moment(`${currentDate.format('YYYY-MM-DD')}T00:00:00Z`).toDate(),
    startTime,
    endTime,
  };
};

interface Args {
  visible: boolean;
  onClose: (id: number) => void;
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

  const date = useMemo(() => getDate(selectedDate), [selectedDate]);

  const { onCreate } = useCreate(onClose);
  const { onUpdate, defaultValues, confirmModalState, setConfirmModalState } =
    useUpdate({ onClose, id });

  const DEFAULT_VALUES: Event.Form = {
    type: '',
    location: '',
    date,
    capacity: 100,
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
  }, [visible, defaultValues, id, date]);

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
    date,
  };
};
