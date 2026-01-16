import { FC } from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { ACTIVE_OPACITY } from './constants';

export const TouchableButton: FC<TouchableOpacityProps> = ({
  children,
  ...rest
}) => {
  return (
    <TouchableOpacity activeOpacity={ACTIVE_OPACITY} {...rest}>
      {children}
    </TouchableOpacity>
  );
};
