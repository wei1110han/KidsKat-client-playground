import { useEffect } from 'react';
import { Animated, useAnimatedValue } from 'react-native';

export const useAnimation = (visible: boolean) => {
  const animation = useAnimatedValue(0);

  useEffect(() => {
     Animated.loop(
      Animated.timing(animation, {
        toValue: 1,
        useNativeDriver: false,
      }),
    ).start();

    
  }, [visible]);

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return { rotate };
};
