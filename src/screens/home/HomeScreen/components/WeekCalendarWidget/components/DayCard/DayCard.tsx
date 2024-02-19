import { TouchableOpacity, View, useWindowDimensions } from 'react-native';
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
        {format(new Date(`${timestamp}T00:00:00`), 'iiiii')}
      </Typography>
      <Typography
        style={{ lineHeight: 15, marginBottom: 4 }}
        type={isActive ? 'footnoteMedium' : 'smallCaption'}>
        {format(new Date(`${timestamp}T00:00:00`), 'dd')}
      </Typography>

      {hasEvents && !isActive && <View style={[styles.dot]} />}
    </TouchableOpacity>
  );
};
