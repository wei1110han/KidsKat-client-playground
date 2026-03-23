import {
  Animated,
  TouchableOpacity,
  View,
  useAnimatedValue,
} from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components';
import { useEffect } from 'react';
import { User } from '@/bus/user';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import palette from '@/themes/palettes/light.palette';
import { OPACITY } from '@/constants';

type ReminderKey =
  | 'eventReminderOneHourBefore'
  | 'eventReminderOneDayBefore'
  | 'eventReminderOneWeekBefore';

interface Props {
  isActive: boolean;
  state: User.UpdateSettingsForm;
  onSelect: (key: ReminderKey) => void;
}

export const Options = ({ isActive, state, onSelect }: Props) => {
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
    outputRange: [0, 228],
  });

  return (
    <Animated.View style={[styles.wrapper, { height }]}>
      <View style={styles.content}>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={OPACITY.ACTIVE}
          onPress={() => onSelect('eventReminderOneHourBefore')}>
          <Typography type="bodySmall">1 hour before</Typography>
          <View style={styles.circleBasis}>
            {state.eventReminderOneHourBefore && (
              <View style={[styles.circleBasis, styles.circle]}>
                <CheckMarkIcon
                  color={palette.text.white}
                  height={16}
                  width={16}
                />
              </View>
            )}
          </View>
        </TouchableOpacity>
        <View style={[styles.center]}>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={OPACITY.ACTIVE}
            onPress={() => onSelect('eventReminderOneDayBefore')}>
            <Typography type="bodySmall">1 day before</Typography>
            <View style={styles.circleBasis}>
              {state.eventReminderOneDayBefore && (
                <View style={[styles.circleBasis, styles.circle]}>
                  <CheckMarkIcon
                    color={palette.text.white}
                    height={16}
                    width={16}
                  />
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={OPACITY.ACTIVE}
          onPress={() => onSelect('eventReminderOneWeekBefore')}>
          <Typography type="bodySmall">1 week before</Typography>
          <View style={styles.circleBasis}>
            {state.eventReminderOneWeekBefore && (
              <View style={[styles.circleBasis, styles.circle]}>
                <CheckMarkIcon
                  color={palette.text.white}
                  height={16}
                  width={16}
                />
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};
