import {ColorValue} from 'react-native';

export type BackgroundColors = {
  default: ColorValue;
};

export type BorderColors = {
  default: ColorValue;
};

export type TextColors = {
  default: ColorValue;
};

export type IconColors = {
  default: ColorValue;
};

export type Palette = {
  background: BackgroundColors;
  text: TextColors;
  icon: IconColors;
  border: BorderColors;
};
