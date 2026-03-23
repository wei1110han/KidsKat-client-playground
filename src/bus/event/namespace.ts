import { Child } from '../child';
import { HomeScreenTabs } from '@/types';

export namespace Event {
  export type Types = 'AVAILABLE' | 'HEADING_TO' | 'INVITE' | 'CAMP';
  export type Statuses = 'CREATED' | 'CANCELED' | 'DONE' | 'HAPPENING';

  export type ItemEmail = {
    id: number;
    email: string;
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  };

  export type GuestNote = {
    id: number;
    eventId: number;
    familyId: number;
    note: string;
    createdAt: string;
    updatedAt: string;
  };

  export type EventHost = {
    createdAt: string;
    familyId: number;
    hasCompletedOnboarding: boolean;
    id: number;
    isMain: false;
    name: string;
    phoneNumber: string;
    updatedAt: string;
    verificationStatus: string;
  };

  export type EventKid = {
    eventId: number;
    kid: Child.Item;
    kidId: number;
    role: 'HOST' | 'GUEST';
    status: 'NO_REPLY' | 'COMING';
  };

  export type Item = {
    id: number;
    type: HomeScreenTabs;

    hostKids: Child.Item[];
    guestKids: Child.Item[];
    eventKids: EventKid[];

    startDate: string;
    endDate: string;

    oldStartDate: string;
    oldEndDate: string;
    eventIcon: number;
    location: string;
    capacity: number;
    note: string;
    hostFamily: number;
    status: Statuses;

    isReacted?: boolean;
    viewed: boolean;
    cancelNote?: string;

    eventEmailInvitations: ItemEmail[];
    guestNotes?: GuestNote[];
    createdByUser?: EventHost;
  };

  export type ItemsObject = {
    [key: string]: Item[];
  };

  export type Detail = Item;

  export type Email = {
    value: string;
  };

  export type Form = {
    type: Types | '';
    location?: string;
    date: {
      startDate: Date;
      endDate: Date;
    };
    capacity?: number;
    note: string;
    hostKids: number[];
    guestKids: Child.Item[];
    eventIcon: number;
    emails: Email[];
  };

  export type ReqCreateItem = Omit<Form, 'guestKids' | 'date' | 'emails'> & {
    guestKids: number[];
    startDate: string;
    endDate: string;
    eventIcon: number;
    invitationEmails: string[];
    notifyFriends?: boolean;
  };
  export type ResCreateItem = Item;

  export type ReqCreateNote = {
    eventId: number;
    note: string;
  };

  export type ReqUpdateNote = {
    noteId: number;
    note: string;
  };

  export type ResNote = GuestNote;

  export type ReqUpdateItem = {
    id: number;
    data: Partial<
      Omit<Form, 'guestKids' | 'date' | 'emails'> & {
        guestKids: number[];
        startDate: string;
        endDate: string;
        eventIcon: number;
        viewed: boolean;
        invitationEmails: string[];
        notifyFriends: boolean;
      }
    >;
  };
  export type ResUpdateItem = Detail;

  export type ReqCancelItem = {
    id: number;
    cancelNote: string;

    date: string;
    type: Types;
    notifyFriends?: boolean;
  };
  export type ResCancelItem = {};

  export type ReqFetchDetail = {
    id: number;
    withoutLoading?: boolean;
  };
  export type ResFetchDetail = Detail;

  export type ReqFetchFriendsItems = {
    endDate: string;
    startDate: string;
    friendKidId?: number;
  };
  export type ResFetchFriendsItems = {
    data: Item[];
  };

  export type ReqFetchMainItems = {
    endDate: string;
    startDate: string;
    myKidId?: number;
    withoutLoading?: boolean;
  };
  export type ResFetchMainItems = {
    data: Item[];
    withoutLoading?: boolean;
  };

  export type ReqFetchSubItems = {
    endDate: string;
    startDate: string;
    myKidId?: number;
    withoutLoading?: boolean;
  };
  export type ResFetchSubItems = {
    data: Item[];
  };

  export type ReqFetchNewItems = {
    offset: number;
    limit: number;
    startDate?: string;
    endDate?: string;
    myKidId?: number;
    withoutLoading?: boolean;
  };
  export type ResFetchNewItems = {
    data: Item[];
  };

  export type ReqFetchLastItems = {
    type: Types;
  };
  export type ResFetchLastItems = {
    data: Item[];
  };

  export type ReqAcceptItem = {
    id: number;
    comingKids: number[];
    noReplyKids: number[];

    date: string;
    type: Types;
  };
  export type ResAcceptItem = Detail;
}
