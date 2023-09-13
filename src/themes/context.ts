import {createContext} from 'react';
import {StatusBarStyle} from 'react-native';

//themes
import {Palette} from './palettes';
import * as palletes from './palettes';

export enum ThemesName {
  LIGHT = 'light',
}

export enum Fonts {
  black = 'PlusJakartaSans-ExtraBlack',
  bold = 'PlusJakartaSans-Bold',
  light = 'PlusJakartaSans-Light',
  extraLight = 'PlusJakartaSans-ExtraLight',
  medium = 'PlusJakartaSans-Medium',
  regular = 'PlusJakartaSans-Regular',
  semiBold = 'PlusJakartaSans-SemiBold',
}

type ThemesItem = {
  pallete: Palette;
  fonts: typeof Fonts;
};

type Themes = {
  light: ThemesItem;
};

export const themes: Themes = {
  light: {
    pallete: palletes[ThemesName.LIGHT],
    fonts: Fonts,
  },
};

export const ThemeContext = createContext(themes[ThemesName.LIGHT]);
