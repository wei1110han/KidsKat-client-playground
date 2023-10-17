import { Event, eventActions } from '@/bus/event';
import { yupResolver } from '@hookform/resolvers/yup';

import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useAppDispatch } from '@/store';

const getDate = () => {
  const dateObject = new Date();

  const [date, startTime] = dateObject.toISOString().split('T');
  dateObject.setHours(dateObject.getHours() + 1);

  const [_, endTime] = dateObject.toISOString().split('T');

  return { date, startTime, endTime };
};

export const useData = (visible: boolean) => {
  const dispatch = useAppDispatch();
  const { date, endTime, startTime } = useMemo(() => getDate(), [visible]);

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
    senders: [],
    receivers: [],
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

  useEffect(() => {
    if (visible) {
      reset(DEFAULT_VALUES);
    }
  }, [visible]);

  const onSubmit = (data: Event.Form) => {
    dispatch(eventActions.createItemAsync(data));
  };

  return { control, onSubmit: handleSubmit(onSubmit), isValid };
};
