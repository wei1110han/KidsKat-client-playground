import { Event } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

export const useData = (visible: boolean) => {
  const [date, time] = new Date().toISOString().split('T');

  const DEFAULT_VALUES: Event.Form = {
    type: '',
    location: '',
    date: {
      date,
      endTime: time.split('.')[0],
      startTime: time.split('.')[0],
    },
    capacity: 0,
    note: '',
    senders: [],
  };

  const { control, reset } = useForm<Event.Form>({
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (visible) {
      reset(DEFAULT_VALUES);
    }
  }, [visible]);

  return { control };
};
