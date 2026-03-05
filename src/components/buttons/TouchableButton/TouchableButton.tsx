import { FC } from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { OPACITY } from '@/constants';

export const TouchableButton: FC<TouchableOpacityProps> = ({
  children,
  ...rest
}) => {
  return (
    <TouchableOpacity activeOpacity={OPACITY.ACTIVE} {...rest}>
      {children}
    </TouchableOpacity>
  );
};
