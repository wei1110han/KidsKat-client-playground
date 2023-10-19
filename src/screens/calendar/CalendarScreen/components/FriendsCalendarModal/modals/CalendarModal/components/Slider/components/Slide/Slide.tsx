import { generateCalendarDays } from '@/screens/calendar/helpers';

import { useMemo } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { CalendarDayCell } from './components';
import { CalendarLayout } from '@/screens/calendar/CalendarScreen/layouts';

interface Props {
  date: string;
}

export const Slide = ({ date }: Props) => {
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  const weeks = useMemo(() => generateCalendarDays(date), [date]);

  return (
    <CalendarLayout date={date}>
      {weeks.map((days, index) => (
        <View key={index} style={styles.week}>
          {days.map(({ date, isOutFromMonth }) => (
            <CalendarDayCell
              isOutFromMonth={isOutFromMonth}
              key={date}
              date={date}
              // events={EVENTS}
              events={[]}
              weeksCount={weeks.length}
              subtrahend={276}
            />
          ))}
        </View>
      ))}
    </CalendarLayout>
  );
};
