import { Typography, TypographyProps } from '@/components/base';
import { FC } from 'react';
import { useData } from './useData';
import { styles } from './styles';

interface Props {
  startDate: string;
  endDate: string;
  showOnlyMonths?: boolean;
  type?: TypographyProps['type'];
  color?: TypographyProps['color'];
  numberOfLines?: number;
}

export const DateView: FC<Props> = ({
  endDate,
  startDate,
  showOnlyMonths,
  type = 'hintMedium',
  color = 'secondary',
  numberOfLines = 1,
}) => {
  const { fullTimeRangeInMonths, fullTimeRange } = useData({
    endDate,
    startDate,
  });

  return (
    <Typography
      type={type}
      color={color}
      style={styles.shrink}
      numberOfLines={numberOfLines}>
      {showOnlyMonths ? fullTimeRangeInMonths : fullTimeRange}
    </Typography>
  );
};
