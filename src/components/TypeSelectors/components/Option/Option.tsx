import { Typography } from '@/components/base';
import { PropsWithChildren, useEffect } from 'react';
import {
  Animated,
  TouchableOpacity,
  useAnimatedValue,
  useWindowDimensions,
} from 'react-native';
import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { OPACITY } from '@/constants';

interface Props extends PropsWithChildren {
  isActive: boolean;
  onPress: () => void;
  scrollable?: boolean;
  length: number;
}

export const Option = ({
  children,
  isActive,
  onPress,
  scrollable,
  length,
}: Props) => {
  const animation = useAnimatedValue(isActive ? 1 : 0);

  const { width } = useWindowDimensions();
  const styles = getStyles({ scrollable, width, length });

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
      activeOpacity={OPACITY.ACTIVE}>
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
