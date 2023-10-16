import { Invite } from './namespace';

export type InviteState = {
  items: {
    [key in Invite.Types]: Invite.Item[];
  };
};
