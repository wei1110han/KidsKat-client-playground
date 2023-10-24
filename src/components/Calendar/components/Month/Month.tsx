import { View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Day } from './components';
import { Layout } from '../Layout';

import { DateObject } from '@/hooks';
import { Dispatch, SetStateAction } from 'react';
import { Event } from '@/bus/event';

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

interface Props {
  date: DateObject;
  subtrahend: number;
  onOpenFullSchedule: Dispatch<SetStateAction<FullSchedule | null>>;
  events: Event.ItemsObject;
  onPressOnEvent: (id: number) => void;
}

export const Month = ({
  date: { date, weeks },
  subtrahend,
  onOpenFullSchedule,
  events,
  onPressOnEvent,
}: Props) => {
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <Layout date={date}>
      {weeks.map((days, index) => (
        <View key={index} style={styles.week}>
          {days.map(day => (
            <Day
              day={day}
              onOpenFullSchedule={() =>
                onOpenFullSchedule({
                  events: events[day.date] || [],
                  date: day.date,
                })
              }
              key={day.date}
              events={events[day.date] || []}
              subtrahend={subtrahend}
              weeksCount={weeks.length}
              onPressOnEvent={onPressOnEvent}
            />
          ))}
        </View>
      ))}
    </Layout>
  );
};
