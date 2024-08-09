import palette from '@/themes/palettes/light.palette';
import { useEffect } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

interface Args {
  pressed: boolean;
  defaultBackground: string;
  pressedBackground: string;
}

export const useAnimation = ({
  defaultBackground,
  pressed,
  pressedBackground,
}: Args) => {
  const animation = useAnimatedValue(pressed ? 1 : 0);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: pressed ? 1 : 0,
      useNativeDriver: true,
      duration: 0,
    }).start();
  }, [pressed]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [defaultBackground, pressedBackground],
  });

  const opacity = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.6],
  });

  return { backgroundColor, opacity };
};
