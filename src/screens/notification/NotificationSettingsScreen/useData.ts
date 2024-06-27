import { User, userActions, userSelectors } from '@/bus/user';
import { useAppDispatch, useDebounce } from '@/hooks';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

const DEFAULT_VALUES: User.UpdateSettingsForm = {
  eventInvitationReceived: false,
  eventReplyReceived: false,
  eventReminderOneHourBefore: false,
  eventReminderOneDayBefore: false,
  eventReminderOneWeekBefore: false,
};

const getForm = (
  user: User.Detail | null,
): Partial<User.UpdateSettingsForm> => ({
  eventInvitationReceived:
    user?.notificationSettings?.eventInvitationReceived || false,
  eventReplyReceived: user?.notificationSettings?.eventReplyReceived || false,
  eventReminderOneHourBefore:
    user?.notificationSettings?.eventReminderOneHourBefore || false,
  eventReminderOneDayBefore:
    user?.notificationSettings?.eventReminderOneDayBefore || false,
  eventReminderOneWeekBefore:
    user?.notificationSettings?.eventReminderOneWeekBefore || false,
});

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);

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

    dispatch(userActions.updateSettingsAsync(debouncedForm));
  }, [debouncedForm]);

  const onChange = (key: keyof User.UpdateSettingsForm) => (value: boolean) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  return { onChange, form, setForm };
};
