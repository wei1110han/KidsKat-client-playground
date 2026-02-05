import { AvailableScreen } from '../AvailableScreen';
import { CampScreen } from '../CampScreen';
import { HeadingScreen } from '../HeadingScreen';
import { InvitesScreen } from '../InvitesScreen';
import { HomeScreenTabs } from '../constants';
import SunIcon from '@/assets/icons/navigation/sun.svg';
import HeadingIcon from '@/assets/icons/navigation/heading.svg';
import CampIcon from '@/assets/icons/navigation/camp.svg';
import InvitesIcon from '@/assets/icons/navigation/invites.svg';
import { EVENT_COLORS } from '@/bus/event';
import moment from 'moment';

export const ROUTES = [
  { key: HomeScreenTabs.AVAILABLE, title: '' },
  { key: HomeScreenTabs.HEADING, title: '' },
  { key: HomeScreenTabs.CAMP, title: '' },
  { key: HomeScreenTabs.INVITES, title: '' },
];

export const TAB_COMPONENTS = {
  [HomeScreenTabs.AVAILABLE]: AvailableScreen,
  [HomeScreenTabs.HEADING]: HeadingScreen,
  [HomeScreenTabs.CAMP]: CampScreen,
  [HomeScreenTabs.INVITES]: InvitesScreen,
};

export const TAB_ICON_MAP = {
  [HomeScreenTabs.AVAILABLE]: { Icon: SunIcon, color: EVENT_COLORS.AVAILABLE },
  [HomeScreenTabs.HEADING]: {
    Icon: HeadingIcon,
    color: EVENT_COLORS.HEADING_TO,
  },
  [HomeScreenTabs.CAMP]: { Icon: CampIcon, color: EVENT_COLORS.CAMP },
  [HomeScreenTabs.INVITES]: { Icon: InvitesIcon, color: EVENT_COLORS.INVITE },
};

export const EVENTS_FETCH_PARAMS = {
  startDate: moment().toISOString(),
  endDate: moment().add(1, 'month').toISOString(),
  withoutLoading: true,
};
