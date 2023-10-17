import { TouchableOpacity, View } from 'react-native';
import { getStyles } from './styles';
import { Typography } from '@/components/base';
import { format } from 'date-fns';

interface Props {
  isActive: boolean;
  onPress: () => void;
  timestamp: string;
  hasEvents: boolean;
  disabled: boolean;
}

export const DayCard = ({
  hasEvents,
  isActive,
  onPress,
  timestamp,
  disabled,
}: Props) => {
  const styles = getStyles({ isActive, disabled });

  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.wrapper}
      disabled={disabled}
      activeOpacity={0.6}>
      <Typography type={isActive ? 'smallerMediumCaption' : 'smallerCaption'}>
        {format(new Date(timestamp), 'iiiii')}
      </Typography>
      <Typography type={isActive ? 'footnoteMedium' : 'smallCaption'}>
        {format(new Date(timestamp), 'dd')}
      </Typography>

      {hasEvents && !isActive ? (
        <View style={[styles.baseDot, styles.dot]} />
      ) : (
        <View />
      )}
    </TouchableOpacity>
  );
};
