import { Event } from './namespace';

export type EventState = {
  mainItems: Event.Item[]; //Calendar
  lastItems: {
    [key in Event.Types]: Event.Types[]; // Copy from
  };
  detail: Event.Detail | null; // Detail
  newItems: Event.Item[]; // Home screen top section
  subItems: Event.Item[]; // Home screen by date
  friendsItems: Event.Item[]; // See friend schedule
};
