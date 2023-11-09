import { Dispatch, SetStateAction, useMemo } from 'react';
import { generateWeekDays } from './helpers';
import { ScrollView, View } from 'react-native';
import { DayCard } from './components';
import { styles } from './styles';
import { Event } from '@/bus/event';

interface Props {
  setActive: Dispatch<SetStateAction<string>>;
  active: string;
  events: Event.ItemsObject;
}

export const WeekCalendarWidget = ({ active, setActive, events }: Props) => {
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
      <ScrollView
        horizontal
        contentContainerStyle={styles.container}
        showsHorizontalScrollIndicator={false}>
        {weekDays.map((timestamp, _index) => (
          <DayCard
            key={timestamp}
            onPress={() => setActive(timestamp)}
            timestamp={timestamp}
            isActive={timestamp === active}
            hasEvents={!!events?.[timestamp]?.length}
            disabled={_index < index}
          />
        ))}
      </ScrollView>
    </View>
  );
};
