import { Dispatch, SetStateAction, useMemo } from 'react';
import { generateWeekDays } from './helpers';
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

  const index = useMemo(
    () =>
      weekDays.findIndex(
        date => date === new Date().toISOString().split('T')[0],
      ),
    [weekDays, active],
  );

  return (
    <View style={styles.wrapper}>
      {weekDays.map((timestamp, _index) => (
        <DayCard
          key={timestamp}
          onPress={() => setActive(timestamp)}
          timestamp={timestamp}
          isActive={timestamp === active}
          hasEvents={false}
          disabled={_index < index}
        />
      ))}
    </View>
  );
};
