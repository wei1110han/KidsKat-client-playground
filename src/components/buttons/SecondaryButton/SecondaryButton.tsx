import { getStyles } from './styles';
import { BaseProps } from '../types';

import { BaseButton } from '../BaseButton';

interface Props extends Omit<BaseProps, 'pressed'> {}

export const SecondaryButton = (props: Props) => {
  return <BaseButton {...props} getStyles={getStyles} />;
};
