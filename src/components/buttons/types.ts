import { PressableProps, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { SvgProps } from 'react-native-svg';

type IconRenderer = (props: SvgProps) => React.ReactNode;

type SizeKeys = 'default' | 'small';
export type Sizes = {
  [key in SizeKeys]: number;
};

export interface BaseProps extends ViewProps {
  pressed: boolean;
  onPress: PressableProps['onPress'];
  disabled?: boolean;
  leftIcon?: IconRenderer;
  rightIcon?: IconRenderer;
  size?: SizeKeys;
  wrapperStyle?: PressableProps['style'];
}

export interface Styles {
  container: ViewStyle;
  text: TextStyle;
}
