import { getStyles } from './styles';
import { BaseProps } from '../types';

import { BaseButton } from '../BaseButton';
import palette from '@/themes/palettes/light.palette';

interface Props extends Omit<BaseProps, 'pressed'> {
  textColor?: string;
}

export const TertiaryButton = ({ textColor, ...props }: Props) => {
  return (
    <BaseButton
      {...props}
      defaultBackground="transparent"
      pressedBackground={palette.colors.black}
      getStyles={getStyles(textColor)}
    />
  );
};
