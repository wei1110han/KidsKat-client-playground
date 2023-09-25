import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { getStyles } from './styles';

interface Props extends TouchableOpacityProps {
  size: number;
}

export const IconButton = ({ size, children, ...rest }: Props) => {
  const styles = getStyles(size);
  return (
    <TouchableOpacity
      {...rest}
      style={[styles.wrapper, rest.style]}
      activeOpacity={0.6}>
      {children}
    </TouchableOpacity>
  );
};
