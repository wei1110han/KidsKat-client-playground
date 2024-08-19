import { Typography } from '@/components/base';
import palette from '@/themes/palettes/light.palette';
import { BaseButton } from '../BaseButton';
import { BaseProps } from '../types';
import { getStyles } from './styles';
import { TouchableOpacity } from 'react-native';

interface Props extends Omit<BaseProps, 'pressed'> {
  color?: keyof typeof palette.colors;
}

export const ColouredBackgroundButton: React.FC<Props> = ({
  color = 'black',
  children,
  ...reset
}: Props) => {
  return (
    <BaseButton
      {...reset}
      isTouchableOpacity
      defaultBackground={palette.colors[color]}
      pressedBackground={palette.colors[color]}
      getStyles={getStyles(color)}>
      {children}
    </BaseButton>
  );
};
