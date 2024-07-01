import { Typography } from '@/components/base';
import palette from '@/themes/palettes/light.palette';
import { BaseButton } from '../BaseButton';
import { BaseProps } from '../types';
import { getStyles } from './styles';

interface Props extends Omit<BaseProps, 'pressed'> {
  color?: keyof typeof palette.colors;
  text?: string;
}

export const ColouredBackgroundButton: React.FC<Props> = ({
  color = 'black',
  text = '',
  ...reset
}: Props) => {
  return (
    <BaseButton
      {...reset}
      defaultBackground={palette.colors[color]}
      pressedBackground={palette.colors[color]}
      getStyles={getStyles(color)}>
      <Typography color="white" type="boldText">
        {text}
      </Typography>
    </BaseButton>
  );
};
