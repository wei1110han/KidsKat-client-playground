import { User } from '@/bus/user';

export const getForm = (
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

export const calculateIsOpenedReminders = (
  settings: User.UpdateSettingsForm,
) => {
  const keys: (keyof User.UpdateSettingsForm)[] = [
    'eventReminderOneDayBefore',
    'eventReminderOneHourBefore',
    'eventReminderOneWeekBefore',
  ];

  return keys.some(key => settings[key]);
};
