import palette from '@/themes/palettes/light.palette';
import { useEffect } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

export const useAnimation = (pressed: boolean) => {
  const animation = useAnimatedValue(pressed ? 1 : 0);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: pressed ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [pressed]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', palette.background.dark],
  });

  return { backgroundColor };
};
