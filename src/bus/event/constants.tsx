import palette from '@/themes/palettes/light.palette';

import OpenHouseIcon from '@/assets/icons/events/open-house.svg';
import HeadingToIcon from '@/assets/icons/events/heading-to.svg';
import InviteIcon from '@/assets/icons/events/invite.svg';

export const EVENT_COLORS = {
  HEADING_TO: palette.colors.yellow,
  OPEN_HOUSE: palette.colors.orange,
  INVITE: palette.colors.blue,
};

export const EVENT_ICONS = {
  HEADING_TO: <HeadingToIcon />,
  OPEN_HOUSE: <OpenHouseIcon />,
  INVITE: <InviteIcon />,
};

export const EVENT_TITLES = {
  HEADING_TO: 'Heading to',
  OPEN_HOUSE: 'Open house',
  INVITE: 'Invite',
};
