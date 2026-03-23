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

import DisabledOpenHouseIcon from '@/assets/icons/events/open-house-disabled.svg';
import DisabledHeadingToIcon from '@/assets/icons/events/heading-to-disabled.svg';
import DisabledInviteIcon from '@/assets/icons/events/invite-disabled.svg';
import DisabledBirthdayIcon from '@/assets/icons/events/birthday-disabled.svg';
import DisabledActivitiesIcon from '@/assets/icons/events/activities-disabled.svg';
import DisabledPartyIcon from '@/assets/icons/events/party-disabled.svg';
import DisabledHangoutIcon from '@/assets/icons/events/hangout-disabled.svg';
import DisabledSleepoverIcon from '@/assets/icons/events/sleepover-disabled.svg';
import OccasionsIcon from '@/assets/icons/events/occasions.svg';
import { ReactNode } from 'react';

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
  HEADING_TO: <HeadingIcon color={EVENT_COLORS.HEADING_TO} height={24} />,
  AVAILABLE: <SunIcon color={EVENT_COLORS.AVAILABLE} height={24} />,
  INVITE: <InvitesIcon color={EVENT_COLORS.INVITE} height={24} />,
  CAMP: <CampIcon color={EVENT_COLORS.CAMP} height={24} />,
};

export const DISABLED_EVENT_ICONS: EventIcons = {
  HEADING_TO: <DisabledHeadingToIcon />,
  AVAILABLE: <DisabledOpenHouseIcon />,
  INVITE: <DisabledInviteIcon />,
};

export const INVITE_EVENT_ICONS: EventIcons = {
  0: <InvitesIcon color={EVENT_COLORS.INVITE} height={24} />,
  1: <OccasionsIcon color={EVENT_COLORS.INVITE} height={24} />,
  2: <BirthdayIcon height={24} />,
  3: <ActivitiesIcon height={24} />,
  4: <SleepoverIcon height={24} />,
  5: <PartyIcon height={24} />,
  6: <HangoutIcon height={24} />,
};

export const DISABLED_INVITE_EVENT_ICONS: EventIcons = {
  1: <OccasionsIcon color={EVENT_COLORS.DISABLED} height={40} />,
  2: <DisabledBirthdayIcon height={30} />,
  3: <DisabledActivitiesIcon height={30} />,
  4: <DisabledSleepoverIcon height={30} />,
  5: <DisabledPartyIcon height={30} />,
  6: <DisabledHangoutIcon height={30} />,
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
