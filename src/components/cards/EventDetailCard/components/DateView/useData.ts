import { getTimeRange } from '@/helpers';
import moment from 'moment';

interface Props {
  startDate: string;
  endDate: string;
}

export const useData = ({ startDate, endDate }: Props) => {
  const start = moment(startDate).format('YYYY-MM-DD');
  const end = moment(endDate).format('YYYY-MM-DD');

  const isDifferentDays = start !== end;

  const [startTime, endTime] = getTimeRange(startDate, endDate).split(' - ');

  const [startDateFormatted, endDateFormatted] = getTimeRange(
    startDate,
    endDate,
    true,
  ).split(' - ');

  const fullTimeRange = `${startDateFormatted} ${startTime} - ${
    isDifferentDays ? endDateFormatted + ' ' : ''
  }${endTime}`;

  const startMonth = moment(startDate).format('ddd M/D');

  const endMonth = moment(endDate).format('ddd M/D');

  const fullTimeRangeInMonths = `${startMonth} - ${endMonth}`;

  return { fullTimeRangeInMonths, fullTimeRange };
};
