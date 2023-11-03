import { User, userActions } from '@/bus/user';
import { useAppDispatch, useDebounce } from '@/hooks';
import { useEffect, useState } from 'react';

const DEFAULT_VALUES: User.UpdateSettingsForm = {
  eventInvitations: false,
  eventReminders: false,
  eventReplies: false,
  remindersOptions: {
    oneHour: false,
    oneDay: false,
    oneWeek: false,
  },
};

export const useData = () => {
  const dispatch = useAppDispatch();

  const [form, setForm] = useState<User.UpdateSettingsForm>(DEFAULT_VALUES);

  const debouncedForm = useDebounce(form, 1000);

  useEffect(() => {
    const { remindersOptions, ...rest } = debouncedForm;

    const reminderTypes = Object.entries(remindersOptions)
      .filter(([_, value]) => value)
      .map(([key]) => key);

    const data: User.ReqUpdateSettings = {
      ...rest,
      reminderTypes,
    };

    dispatch(userActions.updateSettingsAsync(data));
  }, [debouncedForm]);

  const onChange = (key: keyof User.UpdateSettingsForm) => (value: boolean) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const onChangeReminderOptions = (
    key: keyof User.UpdateSettingsForm['remindersOptions'],
  ) => {
    setForm(prev => ({
      ...prev,
      remindersOptions: {
        ...prev.remindersOptions,
        [key]: !prev.remindersOptions[key],
      },
    }));
  };

  return { onChange, form, setForm, onChangeReminderOptions };
};
