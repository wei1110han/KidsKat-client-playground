import { Typography } from '@/components/base';
import { PropsWithChildren, useEffect } from 'react';
import { Animated, TouchableOpacity, useAnimatedValue } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

interface Props extends PropsWithChildren {
  isActive: boolean;
  onPress: () => void;
}

export const Option = ({ children, isActive, onPress }: Props) => {
  const animation = useAnimatedValue(isActive ? 1 : 0);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isActive ? 1 : 0,
      useNativeDriver: true,
      duration: 200,
    }).start();
  }, [isActive]);

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [palette.background.default, palette.colors.black],
  });

  return (
    <TouchableOpacity
      style={styles.wrapper}
      onPress={onPress}
      disabled={isActive}
      activeOpacity={0.8}>
      <Animated.View style={[styles.content, { backgroundColor }]}>
        <Typography
          color={isActive ? 'white' : 'default'}
          type={isActive ? 'subHeadlineSemiBold' : 'subHeadlineRegular'}>
          {children}
        </Typography>
      </Animated.View>
    </TouchableOpacity>
  );
};
