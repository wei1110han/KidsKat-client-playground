import { Event } from '@/bus/event';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const DEFAULT_VALUES: Event.Form = {
  type: '',
};

export const useData = (visible: boolean) => {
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
