import { TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface Props extends TouchableOpacityProps {
  size: number;
}

export const IconButton = ({ size, children, ...rest }: Props) => {
  return (
    <TouchableOpacity
      {...rest}
      style={{ height: size, width: size }}
      activeOpacity={0.6}>
      {children}
    </TouchableOpacity>
  );
};
