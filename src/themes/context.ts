import { createContext } from 'react';
import { StatusBarStyle } from 'react-native';

//themes
import { Palette } from './palettes';
import * as palletes from './palettes';

export enum ThemesName {
  LIGHT = 'light',
}

export enum Fonts {
  black = 'Poppins-ExtraBlack',
  bold = 'Poppins-Bold',
  light = 'Poppins-Light',
  extraLight = 'Poppins-ExtraLight',
  medium = 'Poppins-Medium',
  regular = 'Poppins-Regular',
  semiBold = 'Poppins-SemiBold',
  poorStoryRegular = 'PoorStory-Regular',
  jakartaSemiBold = 'PlusJakartaSans-SemiBold',
}

type ThemesItem = {
  palette: Palette;
  fonts: typeof Fonts;
};

type Themes = {
  light: ThemesItem;
};

export const themes: Themes = {
  light: {
    palette: palletes[ThemesName.LIGHT],
    fonts: Fonts,
  },
};

export const ThemeContext = createContext(themes[ThemesName.LIGHT]);
