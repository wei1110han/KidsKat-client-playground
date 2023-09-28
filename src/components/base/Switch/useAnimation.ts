import palette from '@/themes/palettes/light.palette';
import { useEffect } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

export const useAnimation = (value: boolean) => {
  const animation = useAnimatedValue(value ? 1 : 0);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: value ? 1 : 0,
      useNativeDriver: false,
      duration: 200,
    }).start();
  }, [value]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [palette.background.disabled, palette.text.default],
  });

  const translateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  return { backgroundColor, translateX };
};
