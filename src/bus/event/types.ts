import { Event } from './namespace';

export type EventState = {
  mainItems: Event.ItemsObject; //Calendar
  lastItems: {
    [key in Event.Types]: Event.Item[]; // Copy from
  };
  detail: Event.Detail | null; // Detail
  newItems: Event.Item[]; // Home screen top section
  subItems: Event.ItemsObject; // Home screen by date
  friendsItems: Event.ItemsObject; // See friend schedule
};
