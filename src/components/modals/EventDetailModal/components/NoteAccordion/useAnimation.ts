import { useState } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

export const useAnimation = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [height, setHeight] = useState<number>();

  const animation = useAnimatedValue(0);

  const onToggle = () => {
    setIsOpened(prev => {
      Animated.timing(animation, {
        useNativeDriver: false,
        toValue: !prev ? 1 : 0,
        duration: 200,
      }).start();

      return !prev;
    });
  };

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const animatedHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, height || 0],
  });

  return { onToggle, rotate, height, animatedHeight, setHeight, isOpened };
};
