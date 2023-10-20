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
}

const EVENTS: Event.Item[] = [
  {
    capacity: 1,
    endDate: '2023-10-19T12:57:43.520Z',
    startDate: '2023-10-19T11:57:43.520Z',
    hostFamily: 8,
    hostKids: [
      {
        name: 'Tes',
        avatar: 1,
        birthYear: 2001,
        id: 2,
        type: 'KID',
        status: 'COMING',
      },
    ],
    id: 1,
    location: '',
    note: '',
    oldEndDate: '',
    oldStartDate: '',
    type: 'OPEN_HOUSE',
  },
  {
    capacity: 1,
    endDate: '2023-10-19T12:57:43.520Z',
    startDate: '2023-10-19T11:57:43.520Z',
    hostFamily: 8,
    hostKids: [
      {
        name: 'Tes',
        avatar: 1,
        birthYear: 2001,
        id: 2,
        type: 'KID',
        status: 'COMING',
      },
    ],
    id: 2,
    location: '',
    note: '',
    oldEndDate: '',
    oldStartDate: '',
    type: 'OPEN_HOUSE',
  },
  {
    capacity: 1,
    endDate: '2023-10-19T12:57:43.520Z',
    startDate: '2023-10-19T11:57:43.520Z',
    hostFamily: 2,
    hostKids: [
      {
        name: 'Tes',
        avatar: 1,
        birthYear: 2001,
        id: 2,
        type: 'KID',
        status: 'COMING',
      },
    ],
    id: 3,
    location: '',
    note: '',
    oldEndDate: '',
    oldStartDate: '',
    type: 'INVITE',
  },
  {
    capacity: 1,
    endDate: '2023-10-19T12:57:43.520Z',
    startDate: '2023-10-19T11:57:43.520Z',
    hostFamily: 8,
    hostKids: [
      {
        name: 'Tes',
        avatar: 1,
        birthYear: 2001,
        id: 2,
        type: 'KID',
        status: 'COMING',
      },
    ],
    id: 4,
    location: '',
    note: '',
    oldEndDate: '2023-10-19T13:57:43.520Z',
    oldStartDate: '2023-10-19T12:57:43.520Z',
    type: 'OPEN_HOUSE',
  },
];

export const Month = ({
  date: { date, weeks },
  subtrahend,
  onOpenFullSchedule,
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
                onOpenFullSchedule({ events: EVENTS, date: day.date })
              }
              key={day.date}
              // events={EVENTS}
              events={[]}
              subtrahend={subtrahend}
              weeksCount={weeks.length}
            />
          ))}
        </View>
      ))}
    </Layout>
  );
};
