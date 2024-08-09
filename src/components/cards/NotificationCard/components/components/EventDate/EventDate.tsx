import { Typography } from '@/components/base';
import { getTimeRange } from '@/helpers';
import moment from 'moment-timezone';
import { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { styles } from './styles';

interface Props {
  startDate?: string;
  endDate?: string;
}

export const EventDate = ({ startDate, endDate }: Props) => {
  const formatDate = useCallback(
    (date?: string) => {
      if (!date) return '';

      return moment(date).format('ddd M/DD');
    },
    [startDate],
  );

  const timeRange = useMemo(() => {
    if (!startDate || !endDate) return '';

    return getTimeRange(startDate, endDate);
  }, [startDate, endDate]);

  const isDifferentDays = useMemo(() => {
    if (!startDate || !endDate) return false;

    return (
      moment(startDate).format('YYYY-DD-MM') !==
      moment(endDate).format('YYYY-DD-MM')
    );
  }, [startDate, endDate]);

  return (
    <View style={styles.wrapper}>
      {isDifferentDays ? (
        <Typography type="footnoteMedium">
          {formatDate(startDate)} - {formatDate(endDate)}
        </Typography>
      ) : (
        <>
          <Typography color="tertiary" type="footnoteMedium">
            {formatDate(startDate)}
          </Typography>
          <Typography type="footnoteMedium">{timeRange}</Typography>
        </>
      )}
    </View>
  );
};
