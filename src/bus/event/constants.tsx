import palette from '@/themes/palettes/light.palette';

import BirthdayIcon from '@/assets/icons/events/birthday.svg';
import ActivitiesIcon from '@/assets/icons/events/activities.svg';
import PartyIcon from '@/assets/icons/events/party.svg';
import HangoutIcon from '@/assets/icons/events/hangout.svg';
import SleepoverIcon from '@/assets/icons/events/sleepover.svg';

import SunIcon from '@/assets/icons/navigation/sun.svg';
import HeadingIcon from '@/assets/icons/navigation/heading.svg';
import CampIcon from '@/assets/icons/navigation/camp.svg';
import InvitesIcon from '@/assets/icons/navigation/invites.svg';

import DisabledBirthdayIcon from '@/assets/icons/events/birthday-disabled.svg';
import DisabledActivitiesIcon from '@/assets/icons/events/activities-disabled.svg';
import DisabledPartyIcon from '@/assets/icons/events/party-disabled.svg';
import DisabledHangoutIcon from '@/assets/icons/events/hangout-disabled.svg';
import DisabledSleepoverIcon from '@/assets/icons/events/sleepover-disabled.svg';
import { ReactNode } from 'react';
import { InviteEventIcons } from './types';

export interface EventIcons {
  [key: string]: ReactNode;
}

export const EVENT_COLORS = {
  AVAILABLE: palette.colors.darkOrange,
  HEADING_TO: palette.colors.yellow,
  INVITE: palette.colors.blue,
  CAMP: palette.colors.pink,
  NOT_ACCEPTED: palette.text.disabled,
  DISABLED: palette.text.tertiary,
  INACTIVE: palette.text.secondary,
};

export const EVENT_ICONS: EventIcons = {
  HEADING_TO: <HeadingIcon color={EVENT_COLORS.HEADING_TO} />,
  AVAILABLE: <SunIcon color={EVENT_COLORS.AVAILABLE} />,
  INVITE: <InvitesIcon color={EVENT_COLORS.INVITE} />,
  CAMP: <CampIcon color={EVENT_COLORS.CAMP} />,
};

const INVITE_ICON_SIZE = 32;
const INVITE_ICON_OPTIONS = {
  width: INVITE_ICON_SIZE,
  height: INVITE_ICON_SIZE,
};

export const INVITE_EVENT_ICONS: EventIcons = {
  [InviteEventIcons.Occasions]: (
    <InvitesIcon color={EVENT_COLORS.INVITE} {...INVITE_ICON_OPTIONS} />
  ),
  [InviteEventIcons.Birthday]: <BirthdayIcon />,
  [InviteEventIcons.Activities]: <ActivitiesIcon />,
  [InviteEventIcons.Sleepover]: <SleepoverIcon />,
  [InviteEventIcons.Party]: <PartyIcon />,
  [InviteEventIcons.Hangout]: <HangoutIcon />,
};

export const DISABLED_INVITE_EVENT_ICONS: EventIcons = {
  [InviteEventIcons.Occasions]: (
    <InvitesIcon color={EVENT_COLORS.DISABLED} {...INVITE_ICON_OPTIONS} />
  ),
  [InviteEventIcons.Birthday]: <DisabledBirthdayIcon />,
  [InviteEventIcons.Activities]: <DisabledActivitiesIcon />,
  [InviteEventIcons.Sleepover]: <DisabledSleepoverIcon />,
  [InviteEventIcons.Party]: <DisabledPartyIcon />,
  [InviteEventIcons.Hangout]: <DisabledHangoutIcon />,
};

export const EVENT_TITLES = {
  AVAILABLE: 'Available',
  HEADING_TO: 'Heading to',
  INVITE: 'Invite',
  CAMP: 'Camp',
};

export const EVENT_DESCRIPTIONS = {
  AVAILABLE: 'is available',
  HEADING_TO: 'is heading to',
  INVITE: 'invited you to',
  CAMP: 'goes to camp',
};
