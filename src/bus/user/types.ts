import { User } from './namespace';

export type UserState = {
  me: User.Detail | null;
  detail: User.Detail | null;
};
