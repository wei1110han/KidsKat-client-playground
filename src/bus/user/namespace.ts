import { Subscription } from '../subscription';

export namespace User {
  export type ReminderTypes = 'day' | 'hour' | 'week';

  export type Detail = {
    phoneNumber: string;
    name: string;
    id: number;
    notificationSettings: {
      eventReminders: boolean;
      eventReplies: boolean;
      eventInvitations: boolean;
      reminderTypes: ReminderTypes[];
    };
    family: {
      id: number;
      subscription: Subscription.InternalItem;
    };
  };

  export type ResFetchMe = {
    user: Detail;
  };

  export type Form = {
    name: string;
    phone: {
      id: number;
      number?: string;
    };
  };

  export type ReqCreateItem = Omit<Form, 'phone'> & {
    phone: {
      number: string;
      code: string;
    };
  };

  export type ReqUpdateItem = {
    data: Partial<
      Omit<Form, 'phone'> & {
        phone: {
          number: string;
          code: string;
        };
      }
    >;
    id: number;
  };

  export type ResFetchDetail = {
    parent: Detail;
  };
  export type ReqFetchDetail = { id: number };

  export type ReqRemoveItem = {
    id: number;
  };

  export type ReqUpdateDeviceToken = {
    token: string;
  };

  export type UpdateSettingsForm = {
    eventInvitations: boolean;
    eventReplies: boolean;
    eventReminders: boolean;

    remindersOptions: {
      oneHour: boolean;
      oneDay: boolean;
      oneWeek: boolean;
    };
  };
  export type ReqUpdateSettings = Omit<
    UpdateSettingsForm,
    'remindersOptions'
  > & {
    reminderTypes: ReminderTypes[];
  };
}
