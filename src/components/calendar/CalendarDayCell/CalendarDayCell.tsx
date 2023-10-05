import { Event } from '@/bus/event';
import { Typography } from '@/components/base';
import { View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { format } from 'date-fns';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  date: string;
  events: Event.Item[];
  isOutFromMonth?: boolean;
  weeksCount: number;
}

const checkIsActive = (date: string) =>
  new Date().toISOString().split('T')[0] === date;

export const CalendarDayCell = ({
  date,
  events,
  isOutFromMonth = false,
  weeksCount,
}: Props) => {
  const { height } = useWindowDimensions();
  const { bottom, top } = useSafeAreaInsets();

  const isActive = checkIsActive(date);
  const styles = getStyles({
    isActive,
    isOutFromMonth,
    weeksCount,
    height,
    offset: bottom + top,
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        <Typography type="caption">{format(new Date(date), 'dd')}</Typography>
      </View>
    </View>
  );
};
