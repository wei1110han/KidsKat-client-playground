export namespace User {
  export type NotificationSettings = {
    friendRequestsEnabled: boolean;
    eventsEnabled: boolean;
    eventReminderOneHourBefore: boolean;
    eventReminderOneDayBefore: boolean;
    eventReminderOneWeekBefore: boolean;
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

  export type UpdateSettingsForm = NotificationSettings;
  export type ReqUpdateSettings = Partial<UpdateSettingsForm>;
  export type ReqUpdateShowQuickTour = { hasCompletedOnboarding: boolean };
}
