import { Subscription } from '../subscription';

export namespace User {
  export type ReminderSettings = {
    eventReminderOneDayBefore: boolean;
    eventReminderOneHourBefore: boolean;
    eventReminderOneWeekBefore: boolean;
  };

  export type NotificationSettings = ReminderSettings & {
    eventInvitationReceived: boolean;
    eventReplyReceived: boolean;
  };

  export type Detail = {
    phoneNumber: string;
    name: string;
    id: number;
    hasCompletedOnboarding: boolean;
    notificationSettings: NotificationSettings;
    family: {
      id: number;
    };
    eventsCount: number;
  };

  export type ResFetchMe = Detail;
  export type Form = {
    name: string;
    phone: {
      id: number;
      number?: string;
    };
  };

  export type ReqCreateItem = Omit<Form, 'phone'> & {
    phoneNumber: string;
  };

  export type ReqUpdateItem = {
    data: Partial<
      Omit<Form, 'phone'> & {
        phoneNumber: string;
      }
    >;
    id: number;
  };

  export type ResFetchDetail = Detail;
  export type ReqFetchDetail = { id: number };

  export type ReqRemoveItem = {
    id: number;
  };

  export type ReqUpdateDeviceToken = {
    token: string;
  };

  export type UpdateSettingsForm = {
    eventReminderOneDayBefore: boolean;
    eventReminderOneHourBefore: boolean;
    eventReminderOneWeekBefore: boolean;
    eventInvitationReceived: boolean;
    eventReplyReceived: boolean;
  };
  export type ReqUpdateSettings = UpdateSettingsForm;
  export type ReqUpdateShowQuickTour = { hasCompletedOnboarding: boolean };
}
