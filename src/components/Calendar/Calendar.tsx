import { View, ViewStyle } from 'react-native';
import { Dispatch, SetStateAction } from 'react';
import { Event } from '@/bus/event';

import { PanGestureHandler } from 'react-native-gesture-handler';

import { getStyles } from './styles';
import { Day, Layout } from './components';
import { Day as DayInterface } from '@/helpers';
import { dateHandler } from '@/lib';

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

interface MonthObject {
  date: Date;
  weeks: DayInterface[][];
}

interface Props {
  month: MonthObject;
  events: Event.ItemsObject;

  subtrahend: number;
  setCurrentDate: Dispatch<SetStateAction<Date>>;

  onOpenFullSchedule: Dispatch<SetStateAction<FullSchedule | null>>;
  onPressOnEvent: (id: number) => void;

  wrapperStyles?: ViewStyle;
  withoutTitle?: boolean;
}

const getDate = (date: Date) => dateHandler.format(date, 'YYYY-MM');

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
            const date = new Date(prev);
            const currentDate = new Date();

            date.setMonth(date.getMonth() + 1);
            currentDate.setMonth(currentDate.getMonth() + 3);

            if (getDate(currentDate) === getDate(date)) {
              return prev;
            }

            return date;
          });
        } else if (isSwipeToPrev) {
          setCurrentDate(prev => {
            const date = new Date(prev);
            const currentDate = new Date();

            date.setMonth(date.getMonth() - 1);
            currentDate.setMonth(currentDate.getMonth() - 2);

            if (getDate(currentDate) === getDate(date)) {
              return prev;
            }

            return date;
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
