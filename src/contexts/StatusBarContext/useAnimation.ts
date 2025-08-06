import { useEffect, useRef } from 'react';
import { Animated, useAnimatedValue } from 'react-native';
import { TStatusBarContextValue } from './types';

interface Args {
  value: TStatusBarContextValue;
}

export const useAnimation = ({ value }: Args) => {
  const animatedValue = useAnimatedValue(0);
  const prevBackgroundColor = useRef(value.backgroundColor);

  useEffect(() => {
    const animation = Animated.timing(animatedValue, {
      toValue: 1,
      duration: 240,
      useNativeDriver: false,
    });

    animatedValue.setValue(0);
    animation.start();

    prevBackgroundColor.current = value.backgroundColor;
  }, [value.backgroundColor]);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [prevBackgroundColor.current, value.backgroundColor],
  });

  return { backgroundColor };
};
