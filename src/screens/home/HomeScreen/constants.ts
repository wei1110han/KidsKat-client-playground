import { AvailableScreen } from '../AvailableScreen';
import { CampScreen } from '../CampScreen';
import { HeadingScreen } from '../HeadingScreen';
import { InvitesScreen } from '../InvitesScreen';
import { HomeScreenTabs } from '@/types';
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

export const EVENTS_FETCH_PARAMS = {
  startDate: moment().toISOString(),
  endDate: moment().add(1, 'month').toISOString(),
  withoutLoading: true,
};
