import { useEffect, useState } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

export const useAnimation = () => {
  const [isOpened, setIsOpened] = useState(false);

  const animation = useAnimatedValue(isOpened ? 1 : 0);

  useEffect(() => {
    console.log(isOpened);

    Animated.timing(animation, {
      toValue: isOpened ? 1 : 0,
      useNativeDriver: false,
      duration: 100,
    }).start();
  }, [isOpened]);

  const opacity = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  return { opacity, setIsOpened };
};
