import { User } from '@/bus/user';
import { REMINDER_SETTINGS_KEYS } from '../constants';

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
  return REMINDER_SETTINGS_KEYS.some(key => settings[key]);
};

export const areReminderSettingsDisabled = (
  settings: User.ReminderSettings,
) => {
  return REMINDER_SETTINGS_KEYS.every(key => !settings[key]);
};
