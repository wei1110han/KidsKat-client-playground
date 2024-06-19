import palette from '@/themes/palettes/light.palette';

import OpenHouseIcon from '@/assets/icons/events/open-house.svg';
import HeadingToIcon from '@/assets/icons/events/heading-to.svg';
import InviteIcon from '@/assets/icons/events/invite.svg';
import BirthdayIcon from '@/assets/icons/events/birthday.svg';
import ActivitiesIcon from '@/assets/icons/events/activities.svg';
import PartyIcon from '@/assets/icons/events/party.svg';
import HangoutIcon from '@/assets/icons/events/hangout.svg';
import SleepoverIcon from '@/assets/icons/events/sleepover.svg';

import DisabledOpenHouseIcon from '@/assets/icons/events/open-house-disabled.svg';
import DisabledHeadingToIcon from '@/assets/icons/events/heading-to-disabled.svg';
import DisabledInviteIcon from '@/assets/icons/events/invite-disabled.svg';
import DisabledBirthdayIcon from '@/assets/icons/events/birthday-disabled.svg';
import DisabledActivitiesIcon from '@/assets/icons/events/activities-disabled.svg';
import DisabledPartyIcon from '@/assets/icons/events/party-disabled.svg';
import DisabledHangoutIcon from '@/assets/icons/events/hangout-disabled.svg';
import DisabledSleepoverIcon from '@/assets/icons/events/sleepover-disabled.svg';
import { ReactNode } from 'react';

export interface EventIcons {
  [key: string]: ReactNode;
}

export const inviteIconKeyMap: Record<number, keyof EventIcons> = {
  1: 'INVITE',
  2: 'BIRTHDAY',
  3: 'ACTIVITIES',
  4: 'SLEEPOVER',
  5: 'PARTY',
  6: 'HANGOUT',
};

export const EVENT_COLORS = {
  HEADING_TO: palette.colors.yellow,
  OPEN_HOUSE: palette.colors.orange,
  INVITE: palette.colors.blue,
  NOT_ACCEPTED: palette.text.disabled,
};

export const EVENT_ICONS: EventIcons = {
  HEADING_TO: <HeadingToIcon />,
  OPEN_HOUSE: <OpenHouseIcon />,
  INVITE: <InviteIcon />,
};

export const DISABLED_EVENT_ICONS: EventIcons = {
  HEADING_TO: <DisabledHeadingToIcon />,
  OPEN_HOUSE: <DisabledOpenHouseIcon />,
  INVITE: <DisabledInviteIcon />,
};

export const INVITE_EVENT_ICONS: EventIcons = {
  INVITE: <InviteIcon />,
  BIRTHDAY: <BirthdayIcon />,
  ACTIVITIES: <ActivitiesIcon />,
  SLEEPOVER: <SleepoverIcon />,
  PARTY: <PartyIcon />,
  HANGOUT: <HangoutIcon />,
};

export const DISABLED_INVITE_EVENT_ICONS: EventIcons = {
  INVITE: <DisabledInviteIcon />,
  BIRTHDAY: <DisabledBirthdayIcon />,
  ACTIVITIES: <DisabledActivitiesIcon />,
  SLEEPOVER: <DisabledSleepoverIcon />,
  PARTY: <DisabledPartyIcon />,
  HANGOUT: <DisabledHangoutIcon />,
};

export const EVENT_TITLES = {
  OPEN_HOUSE: 'Open house',
  HEADING_TO: 'Heading to',
  INVITE: 'Invite',
};
