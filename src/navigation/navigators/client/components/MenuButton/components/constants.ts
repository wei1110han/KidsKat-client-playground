import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

import FriendsIcon from '@/assets/icons/friends.svg';
import ProfileIcon from '@/assets/icons/profile.svg';
import SettingsIcon from '@/assets/icons/settings.svg';
import palette from '@/themes/palettes/light.palette';

export enum MenuKey {
  Friends = 'friends',
  Profile = 'profile',
  Settings = 'settings',
}

export enum MenuColor {
  Default = 'default',
}

interface MenuConfigItem {
  title: string;
  Icon: FC<SvgProps>;
  color: MenuColor;
}

export const MENU_CONFIG: Record<MenuKey, MenuConfigItem> = {
  [MenuKey.Friends]: {
    title: 'Friends',
    Icon: FriendsIcon,
    color: MenuColor.Default,
  },
  [MenuKey.Profile]: {
    title: 'Profile',
    Icon: ProfileIcon,
    color: MenuColor.Default,
  },
  [MenuKey.Settings]: {
    title: 'Settings',
    Icon: SettingsIcon,
    color: MenuColor.Default,
  },
};

export const menuColorMap: Record<MenuColor, string> = {
  [MenuColor.Default]: palette.text.default,
};
