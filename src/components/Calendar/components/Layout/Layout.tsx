import { PropsWithChildren } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Typography } from '@/components/base/Typography';
import { format } from 'date-fns';
import { ScrollView } from 'react-native-gesture-handler';

interface Props extends PropsWithChildren {
  date: string;
  withoutTitle?: boolean;
}

const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const Layout = ({ date, children, withoutTitle }: Props) => {
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <View style={styles.wrapper}>
      {!withoutTitle && (
        <Typography type="headlineMedium" style={styles.header}>
          {format(new Date(date), 'MMMM')}
        </Typography>
      )}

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
        {children}
      </ScrollView>
    </View>
  );
};
