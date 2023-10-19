import { generateCalendarDays } from '@/screens/calendar/helpers';

import { useMemo } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { CalendarDayCell } from './components';
import { CalendarLayout } from '@/screens/calendar/CalendarScreen/layouts';
import { Day } from '@/screens/calendar/CalendarScreen/helpers';

interface Date {
  date: string;
  weeks: Day[][];
}
interface Props {
  date: Date;
}

export const Slide = ({ date: { date, weeks } }: Props) => {
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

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
            />
          ))}
        </View>
      ))}
    </CalendarLayout>
  );
};
