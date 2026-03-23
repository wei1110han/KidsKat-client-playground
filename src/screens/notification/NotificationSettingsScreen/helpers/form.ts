import { User } from '@/bus/user';

export const getForm = (
  user: User.Detail | null,
): User.UpdateSettingsForm => ({
  friendRequestsEnabled:
    user?.notificationSettings?.friendRequestsEnabled ?? false,
  eventsEnabled: user?.notificationSettings?.eventsEnabled ?? false,
  eventReminderOneHourBefore:
    user?.notificationSettings?.eventReminderOneHourBefore ?? false,
  eventReminderOneDayBefore:
    user?.notificationSettings?.eventReminderOneDayBefore ?? false,
  eventReminderOneWeekBefore:
    user?.notificationSettings?.eventReminderOneWeekBefore ?? false,
});

export const calculateIsOpenedReminders = (
  form: User.UpdateSettingsForm,
): boolean =>
  form.eventReminderOneHourBefore ||
  form.eventReminderOneDayBefore ||
  form.eventReminderOneWeekBefore;
