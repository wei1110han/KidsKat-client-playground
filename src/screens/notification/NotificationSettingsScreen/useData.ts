import { User, userActions, userSelectors } from '@/bus/user';
import { useAppDispatch, useDebounce } from '@/hooks';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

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

const getForm = (
  user: User.Detail | null,
): Partial<User.UpdateSettingsForm> => ({
  eventInvitations: user?.notificationSettings?.eventInvitations || false,
  eventReminders: user?.notificationSettings?.eventReminders || false,
  eventReplies: user?.notificationSettings?.eventReplies || false,
  remindersOptions: {
    oneHour:
      !!user?.notificationSettings?.reminderTypes?.includes('hour') || false,
    oneDay:
      !!user?.notificationSettings?.reminderTypes?.includes('day') || false,
    oneWeek:
      !!user?.notificationSettings?.reminderTypes?.includes('week') || false,
  },
});

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);

  console.log(user?.notificationSettings)

  const [form, setForm] = useState<User.UpdateSettingsForm>({
    ...DEFAULT_VALUES,
    ...getForm(user),
  });

  const wasUpdated = useMemo(() => {
    const initialForm = getForm(user);

    try {
      return JSON.stringify(initialForm) !== JSON.stringify(form);
    } catch (e) {
      console.log('stringify error', e);
    }

    return false;
  }, [user, form]);

  const debouncedForm = useDebounce(form, 1);

  useEffect(() => {
    if (!wasUpdated) return;

    const { remindersOptions, ...rest } = debouncedForm;

    const KEYS = {
      oneHour: 'hour',
      oneDay: 'day',
      oneWeek: 'week',
    };

    const reminderTypes = Object.entries(remindersOptions)
      .filter(([_, value]) => value)
      .map(([key]) => KEYS[key as keyof typeof KEYS]) as User.ReminderTypes[];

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
