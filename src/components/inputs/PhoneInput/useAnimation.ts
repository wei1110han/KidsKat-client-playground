import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

export const useAnimation = () => {
  const [isOpened, setIsOpened] = useState(false);

  const animation = useAnimatedValue(0);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: !isOpened ? 0 : 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isOpened]);

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const height = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 280],
  });

  return { isOpened, setIsOpened, rotate, height };
};
