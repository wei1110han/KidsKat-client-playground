import { Dispatch, SetStateAction, useMemo } from 'react';
import { generateWeekDays } from './helpers';
import { View } from 'react-native';
import { DayCard } from './components';
import { styles } from './styles';
import { Event } from '@/bus/event';

import { useSelector } from 'react-redux';
import { refreshSelectors } from '@/bus/refresh';

interface Props {
  setActive: Dispatch<SetStateAction<string>>;
  active: string;
  events: Event.ItemsObject;
}

export const WeekCalendarWidget = ({ active, setActive, events }: Props) => {
  const today = useSelector(refreshSelectors.getDate);

  const { week } = useMemo(() => {
    const dateObject = new Date(`${today}T00:00:00Z`);
    return generateWeekDays(dateObject.toISOString());
  }, [today]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {week.map((timestamp, _index) => (
          <DayCard
            index={_index}
            key={timestamp}
            onPress={() => setActive(timestamp)}
            timestamp={timestamp}
            isActive={timestamp === active}
            hasEvents={!!events?.[timestamp]?.length}
            disabled={false}
          />
        ))}
      </View>
    </View>
  );
};
