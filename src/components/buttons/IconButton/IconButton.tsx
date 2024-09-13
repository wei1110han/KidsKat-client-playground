import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { getStyles } from './styles';

interface Props extends TouchableOpacityProps {
  disabled?: boolean;
  padding?: number;
  pressable?: boolean;
}

export const IconButton = ({
  children,
  disabled,
  padding,
  pressable = true,
  ...rest
}: Props) => {
  const styles = getStyles({ disabled, padding });

  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.6}
      disabled={!pressable}
      style={[styles.wrapper, rest.style]}>
      {children}
    </TouchableOpacity>
  );
};
