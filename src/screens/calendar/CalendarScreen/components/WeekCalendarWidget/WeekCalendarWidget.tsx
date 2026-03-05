import { Dispatch, SetStateAction, useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { FlatList, View } from 'react-native';

import { DayCard } from './components';

import { generateWeekDays } from './helpers';
import { getStyles } from './styles';
import { Event } from '@/bus/event';
import { refreshSelectors } from '@/bus/refresh';

interface Props {
  setActive: Dispatch<SetStateAction<string>>;
  active: string;
  events: Event.ItemsObject;
}

export const WeekCalendarWidget = ({ active, setActive, events }: Props) => {
  const styles = getStyles();
  const today = useSelector(refreshSelectors.getDate);

  const { days } = useMemo(() => {
    const dateObject = new Date(`${today}T00:00:00Z`);
    return generateWeekDays(dateObject.toISOString());
  }, [today]);

  const renderItem = useCallback(
    ({ item, index }: { item: string; index: number }) => (
      <DayCard
        index={index}
        key={item}
        onPress={() => setActive(item)}
        timestamp={item}
        isActive={item === active}
        hasEvents={!!events?.[item]?.length}
        disabled={false}
      />
    ),
    [active, events, setActive],
  );

  return (
    <View style={styles.wrapper}>
      <FlatList
        horizontal
        data={days || []}
        renderItem={renderItem}
        contentContainerStyle={styles.contentContainerStyle}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.toString()}
      />
    </View>
  );
};
