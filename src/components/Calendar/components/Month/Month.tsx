import { View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Day } from './components';
import { Layout } from '../Layout';

import { DateObject } from '@/hooks';

interface Props {
  date: DateObject;
  subtrahend: number;
}

export const Month = ({ date: { date, weeks }, subtrahend }: Props) => {
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <Layout date={date}>
      {weeks.map((days, index) => (
        <View key={index} style={styles.week}>
          {days.map(({ date, isOutFromMonth }) => (
            <Day
              isOutFromMonth={isOutFromMonth}
              key={date}
              date={date}
              // events={EVENTS}
              subtrahend={subtrahend}
              events={[]}
              weeksCount={weeks.length}
            />
          ))}
        </View>
      ))}
    </Layout>
  );
};
