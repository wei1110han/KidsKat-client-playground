import { Dispatch, SetStateAction, useMemo } from 'react';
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

  return (
    <View style={styles.wrapper}>
      {weekDays.map(timestamp => (
        <DayCard
          key={timestamp}
          onPress={() => setActive(timestamp)}
          timestamp={timestamp}
          isActive={timestamp === active}
          hasEvents
        />
      ))}
    </View>
  );
};
