import { getTimeRange } from '@/helpers';
import { getDateLabel } from '../../helpers';
import moment from 'moment';
import { DATE_FORMAT } from './constants';

interface Props {
  startDate: string;
  endDate: string;
}

export const useData = ({ startDate, endDate }: Props) => {
  const start = moment(startDate);
  const end = moment(endDate);
  const today = moment().startOf('day');
  const tomorrow = today.clone().add(1, 'day');

  const isDifferentDays = !start.isSame(end, 'day');

  const [startTime, endTime] = getTimeRange(startDate, endDate).split(' - ');

  const [startDateFormatted, endDateFormatted] = getTimeRange(
    startDate,
    endDate,
    true,
  ).split(' - ');

  const daysDiff = end
    .clone()
    .startOf('day')
    .diff(start.clone().startOf('day'), 'days');
  const relativeLabels =
    daysDiff <= 1 &&
    (start.isSame(today, 'day') || start.isSame(tomorrow, 'day'));

  const startLabel = relativeLabels
    ? getDateLabel(start, startDateFormatted, today, tomorrow)
    : startDateFormatted;
  const endLabel = relativeLabels
    ? getDateLabel(end, endDateFormatted, today, tomorrow)
    : endDateFormatted;

  const fullTimeRangeEndPart = isDifferentDays ? `${endLabel} ` : '';
  const fullTimeRange = `${startLabel} ${startTime} - ${fullTimeRangeEndPart}${endTime}`;

  const startMonthLabel = getDateLabel(start, start.format(DATE_FORMAT), today, tomorrow);
  const endMonthLabel = getDateLabel(end, end.format(DATE_FORMAT), today, tomorrow);
  const fullTimeRangeInMonths = `${startMonthLabel} - ${endMonthLabel}`;

  return { fullTimeRangeInMonths, fullTimeRange };
};
