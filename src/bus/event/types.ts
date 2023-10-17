import { Event } from './namespace';

export type EventState = {
  mainItems: Event.Item[]; //Calendar
  lastItems: {
    [key in Event.EventTypes]: Event.EventTypes[]; // Copy from
  };
  detail: Event.Detail | null; // Detail
  newItems: Event.Item[]; // Home screen top section
  subItems: Event.Item[]; // Home screen
};
