import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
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
  const [offsetIndex, setOffsetIndex] = useState(0);

  const weekDays = useMemo(() => {
    const date = new Date();

    date.setDate(date.getDate() + offsetIndex * 7);

    return generateWeekDays(date.toISOString());
  }, [offsetIndex]);

  const index = useMemo(
    () =>
      weekDays.findIndex(
        date => date === new Date().toISOString().split('T')[0],
      ),
    [weekDays, active],
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {weekDays.map((timestamp, _index) => (
          <DayCard
            key={timestamp}
            onPress={() => setActive(timestamp)}
            timestamp={timestamp}
            isActive={timestamp === active}
            hasEvents={!!events?.[timestamp]?.length}
            disabled={index === -1 || _index < index}
          />
        ))}
      </View>
    </View>
  );
};
