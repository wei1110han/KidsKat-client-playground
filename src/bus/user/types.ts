import { User } from './namespace';

type ReminderState = {
  previousReminderSettings?: User.ReminderSettings;
};

export type UserState = {
  me: (User.Detail & ReminderState) | null;
  detail: User.Detail | null;
};
