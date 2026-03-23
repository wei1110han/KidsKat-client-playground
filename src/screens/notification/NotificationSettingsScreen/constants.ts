import { User } from '@/bus/user';

export const DEFAULT_VALUES: User.UpdateSettingsForm = {
  friendRequestsEnabled: false,
  eventsEnabled: false,
  eventReminderOneHourBefore: false,
  eventReminderOneDayBefore: false,
  eventReminderOneWeekBefore: false,
};

export const DEFAULT_ENABLED_VALUES: User.UpdateSettingsForm = {
  friendRequestsEnabled: true,
  eventsEnabled: true,
  eventReminderOneHourBefore: true,
  eventReminderOneDayBefore: true,
  eventReminderOneWeekBefore: true,
};

export const REMINDER_SETTINGS_KEYS: (keyof User.UpdateSettingsForm)[] = [
  'eventReminderOneHourBefore',
  'eventReminderOneDayBefore',
  'eventReminderOneWeekBefore',
];
