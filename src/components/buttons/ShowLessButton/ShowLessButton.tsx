import { getStyles } from './styles';
import { BaseProps } from '../types';
import ArrowIcon from '@/assets/icons/arrow-up.svg';
import { BaseButton } from '../BaseButton';
import palette from '@/themes/palettes/light.palette';

interface Props extends Omit<BaseProps, 'pressed'> {}

export const ShowLessButton = (props: Props) => {
  return (
    <BaseButton
      {...props}
      defaultBackground={palette.icon.strokeLight}
      pressedBackground={palette.icon.strokeLight}
      getStyles={getStyles}
      children={'Show less'}
      leftIcon={ArrowIcon}
    />
  );
};
