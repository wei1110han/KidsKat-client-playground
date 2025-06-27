import { useEffect } from 'react';
import { useAnimatedValue, Animated } from 'react-native';

interface Args {
  isOpenReminder: boolean;
}

export const useAnimation = ({ isOpenReminder }: Args) => {
  const animation = useAnimatedValue(isOpenReminder ? 0 : 1);

  useEffect(() => {
    Animated.timing(animation, {
      useNativeDriver: false,
      toValue: isOpenReminder ? 0 : 1,
      duration: 300,
    }).start();
  }, [isOpenReminder]);

  const marginTop = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
  });

  return { marginTop };
};
