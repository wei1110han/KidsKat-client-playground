import { View, ViewStyle } from 'react-native';
import { Dispatch, SetStateAction } from 'react';
import { Event } from '@/bus/event';

import { PanGestureHandler } from 'react-native-gesture-handler';

import { getStyles } from './styles';
import { Day, Layout } from './components';
import { Day as DayInterface } from '@/helpers';
import { dateHandler } from '@/lib';
import moment, { Moment } from 'moment';

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

interface MonthObject {
  date: Moment;
  weeks: DayInterface[][];
}

interface Props {
  month: MonthObject;
  events: Event.ItemsObject;

  subtrahend: number;
  setCurrentDate: Dispatch<SetStateAction<Moment>>;

  onOpenFullSchedule: Dispatch<SetStateAction<FullSchedule | null>>;
  onPressOnEvent: (id: number) => void;

  wrapperStyles?: ViewStyle;
  withoutTitle?: boolean;
}

const getDate = (date: Moment) => date.format('YYYY-MM');

export const Calendar = ({
  subtrahend,

  onOpenFullSchedule,
  events,
  onPressOnEvent,
  month,
  setCurrentDate,
  wrapperStyles,
  withoutTitle,
}: Props) => {
  const styles = getStyles();

  return (
    <PanGestureHandler
      onEnded={({ nativeEvent }) => {
        const isSwipeToNext = (nativeEvent.translationX as number) < -20;
        const isSwipeToPrev = (nativeEvent.translationX as number) > 20;

        if (isSwipeToNext) {
          setCurrentDate(prev => {
            const nextMonth = moment(prev).add(1, 'month');
            const currentDate = moment().add(3, 'month');

            if (getDate(nextMonth) === getDate(currentDate)) {
              return prev;
            }

            return nextMonth;
          });
        } else if (isSwipeToPrev) {
          setCurrentDate(prev => {
            const prevMonth = moment(prev).add(-1, 'month');
            const currentDate = moment().add(-2, 'month');

            if (getDate(prevMonth) === getDate(currentDate)) {
              return prev;
            }

            return prevMonth;
          });
        }
      }}>
      <View style={wrapperStyles || styles.wrapper}>
        <Layout date={month.date.toISOString()} withoutTitle={withoutTitle}>
          {month.weeks.map((days, index) => (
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
                  weeksCount={month.weeks.length}
                  onPressOnEvent={onPressOnEvent}
                />
              ))}
            </View>
          ))}
        </Layout>
      </View>
    </PanGestureHandler>
  );
};
