import {
  Animated,
  TouchableOpacity,
  View,
  useAnimatedValue,
} from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components';
import { useEffect } from 'react';

interface Props {
  isActive: boolean;
}

export const Options = ({ isActive }: Props) => {
  const animation = useAnimatedValue(isActive ? 1 : 0);

  useEffect(() => {
    Animated.timing(animation, {
      useNativeDriver: false,
      toValue: isActive ? 1 : 0,
      duration: 300,
    }).start();
  }, [isActive]);

  const height = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 172],
  });

  return (
    <Animated.View style={[styles.wrapper, { height }]}>
      <View style={styles.content}>
        <View style={styles.option}>
          <TouchableOpacity activeOpacity={0.6}>
            <Typography type="bodySmall">1 hour before</Typography>
          </TouchableOpacity>
        </View>
        <View style={[styles.option, styles.center]}>
          <TouchableOpacity activeOpacity={0.6}>
            <Typography type="bodySmall">1 day before</Typography>
          </TouchableOpacity>
        </View>
        <View style={styles.option}>
          <TouchableOpacity activeOpacity={0.6}>
            <Typography type="bodySmall">1 week before</Typography>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};
