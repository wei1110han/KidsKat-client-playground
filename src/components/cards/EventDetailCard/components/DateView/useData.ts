import { getTimeRange } from '@/helpers';
import { getDateLabel } from '../../helpers';
import moment from 'moment';
import { DATE_FORMAT } from './constants';

interface Props {
  startDate: string;
  endDate: string;
  showRelativeLabels?: boolean;
}

export const useData = ({
  startDate,
  endDate,
  showRelativeLabels = true,
}: Props) => {
  const start = moment(startDate);
  const end = moment(endDate);
  const today = moment().startOf('day');
  const tomorrow = today.clone().add(1, 'day');

  const isDifferentDays = !start.isSame(end, 'day');

  const [startTime, endTime] = getTimeRange(startDate, endDate).split(' - ');

  const modifiedStartTime = isDifferentDays
    ? startTime
    : startTime.replace(/am|pm/i, '');

  const [startDateFormatted, endDateFormatted] = getTimeRange(
    startDate,
    endDate,
    true,
  ).split(' - ');

  const startLabel = showRelativeLabels
    ? getDateLabel(start, startDateFormatted, today, tomorrow)
    : startDateFormatted;

  const endLabel = showRelativeLabels
    ? getDateLabel(end, endDateFormatted, today, tomorrow)
    : endDateFormatted;

  const fullTimeRangeEndPart = isDifferentDays ? `${endLabel} ` : '';
  const fullTimeRange = `${startLabel} ${modifiedStartTime} - ${fullTimeRangeEndPart}${endTime}`;

  const startMonthLabel = showRelativeLabels
    ? getDateLabel(start, start.format(DATE_FORMAT), today, tomorrow)
    : start.format(DATE_FORMAT);

  const endMonthLabel = showRelativeLabels
    ? getDateLabel(end, end.format(DATE_FORMAT), today, tomorrow)
    : end.format(DATE_FORMAT);

  const fullTimeRangeInMonths = `${startMonthLabel} - ${endMonthLabel}`;

  return { fullTimeRangeInMonths, fullTimeRange };
};
