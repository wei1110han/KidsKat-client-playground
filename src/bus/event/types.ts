import { Event } from './namespace';

export type EventState = {
  list: Event.Item[];

  mainItems: Event.Item[]; //Calendar
  lastItems: {
    [key in Event.Types]: Event.Item[]; // Copy from
  };
  detail: Event.Detail | null; // Detail
  newItems: Event.Item[]; // Home screen top section
  subItems: Event.Item[]; // Home screen by date
  friendsItems: Event.Item[]; // See friend schedule
};

export enum InviteEventIcons {
  Occasions = 1,
  Birthday = 2,
  Activities = 3,
  Sleepover = 4,
  Party = 5,
  Hangout = 6,
}
