import SunIcon from '@/assets/icons/navigation/sun.svg';
import HeadingIcon from '@/assets/icons/navigation/heading.svg';
import CampIcon from '@/assets/icons/navigation/camp.svg';
import InvitesIcon from '@/assets/icons/navigation/invites.svg';
import palette from '@/themes/palettes/light.palette';
import { HomeScreenTabs } from '../constants';
import { SvgProps } from 'react-native-svg';

export interface TabConfig {
  label: string;
  icon: React.FC<SvgProps>;
}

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

export const TAB_COLORS = {
  available: palette.text.available,
  heading: palette.text.heading,
  camp: palette.text.camp,
  invites: palette.text.invites,
  inactive: palette.text.secondary,
} as const;
