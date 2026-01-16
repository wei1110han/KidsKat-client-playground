import SunIcon from '@/assets/icons/navigation/sun.svg';
import HeadingIcon from '@/assets/icons/navigation/heading.svg';
import CampIcon from '@/assets/icons/navigation/camp.svg';
import InvitesIcon from '@/assets/icons/navigation/invites.svg';

import { TabConfig } from './types';
import palette from '@/themes/palettes/light.palette';
import { HomeScreenTabs } from '../../constants';

export const TABS: Record<HomeScreenTabs, TabConfig> = {
  [HomeScreenTabs.AVAILABLE]: {
    label: 'available',
    icon: SunIcon,
  },
  [HomeScreenTabs.HEADING]: {
    label: 'heading',
    icon: HeadingIcon,
  },
  [HomeScreenTabs.CAMP]: {
    label: 'camp',
    icon: CampIcon,
  },
  [HomeScreenTabs.INVITES]: {
    label: 'invites',
    icon: InvitesIcon,
  },
};

export const TAB_ORDER: HomeScreenTabs[] = [
  HomeScreenTabs.AVAILABLE,
  HomeScreenTabs.HEADING,
  HomeScreenTabs.CAMP,
  HomeScreenTabs.INVITES,
];

export const TAB_COLORS = {
  available: palette.text.available,
  heading: palette.text.heading,
  camp: palette.text.camp,
  invites: palette.text.invites,
  inactive: palette.text.secondary,
} as const;

export const TAB_DIMENSIONS = {
  width: 84,
  height: 40,
  containerPadding: 4,
} as const;
