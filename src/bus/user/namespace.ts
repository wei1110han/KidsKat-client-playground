import {Subscription} from '../subscription';

export namespace User {

    export type Detail = {
        phoneNumber: string;
        name: string;
        id: number;
        notificationSettings: {
            "eventReminderOneDayBefore": boolean,
            "eventReminderOneHourBefore": boolean,
            "eventReminderOneWeekBefore": boolean,
            "eventInvitationReceived": boolean,
            "eventReplyReceived": boolean
        };
        family: {
            id: number;
            subscription: Subscription.InternalItem;
        };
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

        "eventReminderOneDayBefore": boolean,
        "eventReminderOneHourBefore": boolean,
        "eventReminderOneWeekBefore": boolean,
        "eventInvitationReceived": boolean,
        "eventReplyReceived": boolean

    };
    export type ReqUpdateSettings = UpdateSettingsForm

}
