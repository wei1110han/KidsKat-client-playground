import palette from '@/themes/palettes/light.palette';
import { useEffect } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

interface Args {
  pressable?: boolean;
  pressed: boolean;
}

export const useAnimation = ({ pressed, pressable = true }: Args) => {
  const animation = useAnimatedValue(pressed && pressable ? 1 : 0);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: pressed ? (!pressable ? 0 : 1) : 0,
      useNativeDriver: true,
    }).start();
  }, [pressed, pressable]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', palette.background.dark],
  });

  return { backgroundColor };
};
