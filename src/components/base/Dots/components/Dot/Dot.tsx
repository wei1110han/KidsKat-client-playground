import palette from '@/themes/palettes/light.palette';
import { useEffect } from 'react';
import { Animated, useAnimatedValue } from 'react-native';
import { styles } from './styles';

interface Props {
  isActive: boolean;
}

export const Dot = ({ isActive }: Props) => {
  const animation = useAnimatedValue(+isActive);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: +isActive,
      useNativeDriver: true,
      duration: 100,
    }).start();
  }, [isActive]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [palette.icon.stroke, palette.colors.black],
  });

  return <Animated.View style={[styles.wrapper, { backgroundColor }]} />;
};
