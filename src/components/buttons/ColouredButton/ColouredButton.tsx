import palette from '@/themes/palettes/light.palette';
import { BaseButton } from '../BaseButton';
import { BaseProps } from '../types';
import { getStyles } from './styles';

interface Props extends Omit<BaseProps, 'pressed'> {
  color?: keyof typeof palette.colors;
}

export const ColouredButton = ({ color = 'black', ...reset }: Props) => {
  return (
    <BaseButton
      {...reset}
      defaultBackground="transparent"
      pressedBackground={palette.colors[color]}
      getStyles={getStyles(color)}
    />
  );
};
