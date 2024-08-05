import { Typography } from '@/components/base';
import { getTimeRange } from '@/helpers';
import moment from 'moment-timezone';
import { useMemo } from 'react';
import { View } from 'react-native';
import { styles } from './styles';

interface Props {
  startDate: string;
  endDate: string;
}

export const DateView = ({ endDate, startDate }: Props) => {
  const isDifferentDays = useMemo(() => {
    const start = moment(startDate).format('YYYY-MM-DD');
    const end = moment(endDate).format('YYYY-MM-DD');

    return start !== end;
  }, [endDate, startDate]);

  const [startTime, endTime] = useMemo(
    () => getTimeRange(startDate, endDate).split(' - '),
    [startDate, endDate],
  );

  const [startDateFormatted, endDateFormatted] = useMemo(
    () => getTimeRange(startDate, endDate, true).split(' - '),
    [startDate, endDate],
  );

  return (
    <View style={styles.wrapper}>
      {isDifferentDays ? (
        <>
          <View style={styles.row}>
            <Typography
              style={styles.text}
              type="footnoteMedium"
              color="secondary">
              {moment(startDate).format('hh:mm a')}
            </Typography>
            <Typography type="footnoteMedium" color="secondary">
              {'    '}
            </Typography>
            <Typography
              style={styles.text}
              type="footnoteMedium"
              color="secondary">
              {endTime}
            </Typography>
          </View>

          <View style={styles.minus}>
            <Typography type="footnoteMedium" color="secondary">
              -
            </Typography>
          </View>

          <View style={styles.row}>
            <Typography
              style={styles.text}
              type="footnoteMedium"
              color="tertiary">
              {startDateFormatted}
            </Typography>
            <Typography type="footnoteMedium" color="tertiary">
              {'    '}
            </Typography>
            <Typography
              style={styles.text}
              type="footnoteMedium"
              color="tertiary">
              {endDateFormatted}
            </Typography>
          </View>
        </>
      ) : (
        <>
          <Typography style={styles.text} type="footnoteMedium">
            {startTime} - {endTime}
          </Typography>
          <Typography
            style={styles.text}
            type="footnoteMedium"
            color="tertiary">
            {startDateFormatted}
          </Typography>
        </>
      )}
    </View>
  );
};
