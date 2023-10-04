import { Event } from '@/bus/event';
import { Typography } from '@/components/base';
import { View } from 'react-native';
import { getStyles } from './styles';
import { format } from 'date-fns';

interface Props {
  date: string;
  events: Event.Item[];
  isOutFromMonth?: boolean;
}

const checkIsActive = (date: string) =>
  new Date().toISOString().split('T')[0] === date;

export const CalendarDayCell = ({
  date,
  events,
  isOutFromMonth = false,
}: Props) => {
  const isActive = checkIsActive(date);
  const styles = getStyles({ isActive, isOutFromMonth });

  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        <Typography type="caption">{format(new Date(date), 'dd')}</Typography>
      </View>
    </View>
  );
};
