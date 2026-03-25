import { Typography, TypographyProps } from '@/components/base';
import { FC } from 'react';
import { useData } from './useData';
import { styles } from './styles';

interface Props {
  startDate: string;
  endDate: string;
  showOnlyMonths?: boolean;
  showRelativeLabels?: boolean;
  type?: TypographyProps['type'];
  color?: TypographyProps['color'];
  numberOfLines?: number;
}

export const DateView: FC<Props> = ({
  endDate,
  startDate,
  showOnlyMonths,
  showRelativeLabels = true,
  type = 'hintMedium',
  color = 'secondary',
  numberOfLines = 1,
}) => {
  const { fullTimeRangeInMonths, fullTimeRange } = useData({
    endDate,
    startDate,
    showRelativeLabels,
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
