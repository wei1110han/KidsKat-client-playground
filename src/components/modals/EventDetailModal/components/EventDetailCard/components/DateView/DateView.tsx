import { Typography } from '@/components/base';
import { FC } from 'react';
import { useData } from './useData';

interface Props {
  startDate: string;
  endDate: string;
  showOnlyMonths?: boolean;
}

export const DateView: FC<Props> = ({
  endDate,
  startDate,
  showOnlyMonths,
}) => {
  const { fullTimeRangeInMonths, fullTimeRange } = useData({
    endDate,
    startDate,
  });

  return (
    <Typography type="hintMedium" color="secondary">
      {showOnlyMonths ? fullTimeRangeInMonths : fullTimeRange}
    </Typography>
  );
};
