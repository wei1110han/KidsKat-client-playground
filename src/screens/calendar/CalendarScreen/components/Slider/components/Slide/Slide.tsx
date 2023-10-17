import { Typography } from '@/components';
import { generateCalendarDays } from '@/screens/calendar/helpers';
import { format } from 'date-fns';
import { useMemo } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Event } from '@/bus/event';
import { CalendarDayCell } from './components';

interface Props {
  date: string;
}

const EVENTS: Event.Item[] = [
  {
    id: 0,
    type: 'HEADING_TO',
    creator: { avatar: 1, name: '', type: 'KID' },
    endTimestamp: '',
    location: '',
    startTimestamp: '',
  },
  {
    id: 1,
    type: 'HEADING_TO',
    creator: { avatar: 1, name: '', type: 'KID' },
    endTimestamp: '',
    location: '',
    startTimestamp: '',
  },
  {
    id: 2,
    type: 'HEADING_TO',
    creator: { avatar: 1, name: '', type: 'KID' },
    endTimestamp: '',
    location: '',
    startTimestamp: '',
  },
  {
    id: 3,
    type: 'INVITE',
    creator: { avatar: 1, name: '', type: 'KID' },
    endTimestamp: '',
    location: '',
    startTimestamp: '',
  },

  {
    id: 4,
    type: 'INVITE',
    creator: { avatar: 1, name: '', type: 'KID' },
    endTimestamp: '',
    location: '',
    startTimestamp: '',
  },
  {
    id: 5,
    type: 'INVITE',
    creator: { avatar: 1, name: '', type: 'KID' },
    endTimestamp: '',
    location: '',
    startTimestamp: '',
  },
];

const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const Slide = ({ date }: Props) => {
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  const weeks = useMemo(() => generateCalendarDays(date), [date]);

  return (
    <View style={styles.wrapper}>
      <Typography type="headlineMedium" style={styles.header}>
        {format(new Date(date), 'MMMM')}
      </Typography>

      <View style={styles.week}>
        {WEEK_DAYS.map((day, index) => (
          <View style={styles.weekDay} key={index}>
            <Typography type="caption" color="hints">
              {day}
            </Typography>
          </View>
        ))}
      </View>
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {weeks.map((days, index) => (
          <View key={index} style={[styles.week, styles.weekDate]}>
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
      </ScrollView>
    </View>
  );
};
