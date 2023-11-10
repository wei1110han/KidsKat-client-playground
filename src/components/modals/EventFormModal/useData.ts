import { Event, eventActions } from '@/bus/event';
import { yupResolver } from '@hookform/resolvers/yup';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useAppDispatch } from '@/hooks';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useCreate } from './useCreate';
import { useUpdate } from './useUpdate';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';

const getDate = () => {
  const dateObject = new Date();

  dateObject.setHours(dateObject.getHours() + 1);

  const [date, startTime] = dateObject.toISOString().split('T');
  dateObject.setHours(dateObject.getHours() + 1);

  const [_, endTime] = dateObject.toISOString().split('T');

  return { date, startTime, endTime };
};

interface Args {
  visible: boolean;
  onClose: () => void;
  id?: number;
}

export const useData = ({ onClose, visible, id }: Args) => {
  const [step, setStep] = useState(0);

  const isLoading = useSelector(uiSelectors.getLoading('event_actions'));

  const { date, endTime, startTime } = useMemo(() => getDate(), [visible]);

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
    capacity: 0,
    note: '',
    hostKids: [],
    guestKids: [],
  };

  const {
    control,
    reset,
    formState: { isValid, errors },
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
    isValid,
    confirmModalState,
    setConfirmModalState,
    reset,
    step,
    setStep,
    setDefault,
    handleSubmit,
  };
};
