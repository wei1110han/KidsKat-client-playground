import { User } from '@/bus/user';

export const DEFAULT_VALUES: User.UpdateSettingsForm = {
  eventInvitationReceived: false,
  eventReplyReceived: false,
  eventReminderOneHourBefore: false,
  eventReminderOneDayBefore: false,
  eventReminderOneWeekBefore: false,
};

export const DEFAULT_ENABLED_VALUES: User.UpdateSettingsForm = {
  eventInvitationReceived: true,
  eventReplyReceived: true,
  eventReminderOneHourBefore: true,
  eventReminderOneDayBefore: true,
  eventReminderOneWeekBefore: true,
};
