import { ClientScreenProps, ClientTabParamList } from '.';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

import HomeIcon from '@/assets/icons/navigation/home.svg';
import CalendarIcon from '@/assets/icons/navigation/calendar.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import BurgerIcon from '@/assets/icons/navigation/burger.svg';
import NotificationIcon from '@/assets/icons/navigation/notification.svg';
import { CalendarNavigator, HomeNavigator } from './navigators';
import { NotificationListScreen } from '@/screens';
import { Routes } from '@/navigation/helpers/Routes';
import { COPILOT_STEPS } from '@/components/onboarding/quickTour/types';

const Empty = () => <></>;

interface Tab {
  name: keyof ClientTabParamList;
  component: FC<ClientScreenProps<Tab['name']>>;
  icon: FC<SvgProps>;
  isAdd?: boolean;
  hasBadge?: boolean;
  isMenu?: boolean;
  mainScreen?: any;
}

export const TABS: Tab[] = [
  {
    name: Routes.HOME_NAVIGATOR,
    component: HomeNavigator,
    icon: HomeIcon,
    mainScreen: Routes.HOME_AVAILABLE,
  },
  {
    name: Routes.CALENDAR_NAVIGATOR,
    component: CalendarNavigator,
    icon: CalendarIcon,
    mainScreen: Routes.CALENDAR,
  },
  {
    name: Routes.EVENT_CREATE_NAVIGATOR,
    component: Empty,
    icon: PlusIcon,
    isAdd: true,
  },
  {
    name: Routes.NOTIFICATION_LIST,
    component: NotificationListScreen as Tab['component'],
    icon: NotificationIcon,
    hasBadge: true,
  },
    {
    name: COPILOT_STEPS.MENU,
    component: Empty,
    icon: BurgerIcon,
    isMenu: true,
  },
];
