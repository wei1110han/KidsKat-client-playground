import { TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Typography } from '@/components/base';
import moment from 'moment-timezone';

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
  const { width } = useWindowDimensions();

  const styles = getStyles({ isActive, disabled, width });

  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.wrapper}
      disabled={disabled}
      activeOpacity={0.6}>
      <Typography
        style={{ lineHeight: 12 }}
        type={isActive ? 'smallerMediumCaption' : 'smallerCaption'}>
        {moment(timestamp).format('dd')[0]}
      </Typography>
      <Typography
        style={{ fontSize: !index ? 11 : 12, lineHeight: 15 }}
        type={isActive ? 'footnoteMedium' : 'smallCaption'}>
        {!index ? 'Today' : moment(timestamp).format('DD')}
      </Typography>
      {hasEvents && !isActive && <View style={[styles.dot]} />}
    </TouchableOpacity>
  );
};
