import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import { generateWeekDays } from '../helpers';
import { View } from 'react-native';
import { DayCard } from './components';
import { styles } from './styles';

interface Props {
  setActive: Dispatch<SetStateAction<string>>;
  active: string;
}

export const WeekCalendarWidget = ({ active, setActive }: Props) => {
  const weekDays = useMemo(
    () => generateWeekDays(new Date().toISOString()),
    [],
  );

  const index = useMemo(() => {
    const index = weekDays.findIndex(timestamp => {
      const [date] = timestamp.split('T');
      const [currentDate] = new Date().toISOString().split('T');

      return date === currentDate;
    });

    return index;
  }, [weekDays]);

  useEffect(() => {
    weekDays[index] && setActive(weekDays[index]);
  }, [index, weekDays])

  return (
    <View style={styles.wrapper}>
      {weekDays.map((timestamp, _index) => (
        <DayCard
          key={timestamp}
          onPress={() => setActive(timestamp)}
          timestamp={timestamp}
          isActive={timestamp === active}
          hasEvents
          disabled={_index < index}
        />
      ))}
    </View>
  );
};
