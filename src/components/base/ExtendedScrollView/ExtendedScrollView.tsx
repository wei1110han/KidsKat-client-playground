import { Animated, Platform, ScrollView, ScrollViewProps } from 'react-native';

const automaticallyAdjustKeyboardInsets = Platform.select({
  ios: undefined,
  android: true,
});

export const ExtendedScrollView = ({ children, ...rest }: ScrollViewProps) => {
  return (
    <Animated.ScrollView
      {...rest}
      automaticallyAdjustKeyboardInsets={automaticallyAdjustKeyboardInsets}>
      {children}
    </Animated.ScrollView>
  );
};
