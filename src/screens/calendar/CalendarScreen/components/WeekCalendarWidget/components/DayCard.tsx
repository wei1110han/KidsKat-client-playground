import { TouchableOpacity, View } from 'react-native';
import { getStyles } from './styles';
import { Typography } from '@/components/base';
import moment from 'moment-timezone';
import { DAY_WIDTH } from '../constants';
import { OPACITY } from '@/constants';

interface Props {
  isActive: boolean;
  onPress: () => void;
  timestamp: string;
  hasEvents: boolean;
  disabled: boolean;
  index: number;
}

export const DayCard = ({
  hasEvents,
  isActive,
  onPress,
  timestamp,
  disabled,
  index,
}: Props) => {
  const styles = getStyles({ isActive, disabled, size: DAY_WIDTH });

  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.wrapper}
      disabled={disabled}
      activeOpacity={OPACITY.ACTIVE}>
      <Typography
        style={styles.dateTitle}
        type={isActive ? 'smallerMediumCaption' : 'smallerCaption'}>
        {moment(timestamp).format('dd')[0]}
      </Typography>
      <Typography type="smallCaption">
        {!index ? 'Today' : moment(timestamp).format('DD')}
      </Typography>
      {hasEvents && !isActive && <View style={[styles.dot]} />}
    </TouchableOpacity>
  );
};
