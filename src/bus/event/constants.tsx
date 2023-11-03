import palette from '@/themes/palettes/light.palette';

import OpenHouseIcon from '@/assets/icons/events/open-house.svg';
import HeadingToIcon from '@/assets/icons/events/heading-to.svg';
import InviteIcon from '@/assets/icons/events/invite.svg';

import DisabledOpenHouseIcon from '@/assets/icons/events/open-house-disabled.svg';
import DisabledHeadingToIcon from '@/assets/icons/events/heading-to-disabled.svg';
import DisabledInviteIcon from '@/assets/icons/events/invite-disabled.svg';

export const EVENT_COLORS = {
  HEADING_TO: palette.colors.yellow,
  OPEN_HOUSE: palette.colors.orange,
  INVITE: palette.colors.blue,
  NOT_ACCEPTED: palette.text.disabled,
};

export const EVENT_ICONS = {
  HEADING_TO: <HeadingToIcon />,
  OPEN_HOUSE: <OpenHouseIcon />,
  INVITE: <InviteIcon />,
};

export const DISABLED_EVENT_ICONS = {
  HEADING_TO: <DisabledHeadingToIcon />,
  OPEN_HOUSE: <DisabledOpenHouseIcon />,
  INVITE: <DisabledInviteIcon />,
};

export const EVENT_TITLES = {
  OPEN_HOUSE: 'Open house',
  HEADING_TO: 'Heading to',
  INVITE: 'Invite',
};
