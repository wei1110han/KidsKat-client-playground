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
import { familySelectors } from '@/bus/family';
import { useActionMiddleware } from '@/hooks';

const START_TIME = '13:00:00';
const END_TIME = '15:00:00';

const getDate = (selectedDate: string) => {
  const currentDate = selectedDate ? moment(selectedDate) : moment();

  return {
    startDate: moment(
      `${currentDate.format('YYYY-MM-DD')}T${START_TIME}`,
    ).toDate(),
    endDate: moment(`${currentDate.format('YYYY-MM-DD')}T${END_TIME}`).toDate(),
  };
};

interface Args {
  visible: boolean;
  onClose: (id: number) => void;
  id?: number;
  initialType?: Event.Types;
}

export const useData = ({ onClose, visible, id, initialType }: Args) => {
  const [step, setStep] = useState(0);
  const dateFromCalendar = useSelector(dateSelectors.getCalendar);
  const dateFromHome = useSelector(dateSelectors.getHome);
  const family = useSelector(familySelectors.getMyDetail);

  const isLoading = useSelector(uiSelectors.getLoading('event_actions'));

  const children = useMemo(() => family?.kids || [], [family]);
  const selectedDate = useMemo(() => {
    const currentRoute = getCurrentRoute();

    if (currentRoute === Routes.HOME) return dateFromHome;
    if (currentRoute === Routes.CALENDAR) return dateFromCalendar;

    return '';
  }, [dateFromCalendar, dateFromHome]);

  const { onCreate } = useCreate(onClose);
  const { onUpdate, defaultValues, confirmModalState, setConfirmModalState } =
    useUpdate({ onClose, id });

  const DEFAULT_VALUES: Event.Form = {
    type: initialType || '',
    location: '',
    date: getDate(selectedDate),
    capacity: 100,
    note: '',
    hostKids: children[0] ? [children[0].id] : [],
    guestKids: [],
    eventIcon: 1,
    emails: [],
  };

  const {
    control,
    reset,
    trigger,
    formState: { isValid, isDirty },
    handleSubmit,
    watch,
    getValues,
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
    setStep(visible ? (id || initialType ? 2 : 1) : 0);
  }, [visible, id, initialType]);

  return {
    isLoading,
    control,
    onSubmit: handleSubmit(useActionMiddleware(id ? onUpdate : onCreate)),
    isValid,
    confirmModalState,
    setConfirmModalState,
    reset,
    step,
    setStep,
    setDefault,
    watch,
    getValues,
    trigger,
    isDirty: !id || isDirty,
  };
};
