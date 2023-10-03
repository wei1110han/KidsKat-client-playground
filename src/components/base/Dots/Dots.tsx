import { View, ViewProps } from 'react-native';
import { Dot } from './components';
import { styles } from './styles';

interface Props extends ViewProps {
  active: number;
  count: number;
  align?: 'center';
}

export const Dots = ({
  active,
  count,
  align: justifyContent,
  ...rest
}: Props) => {
  const arr = Array.from({ length: count }, (_, index) => index);

  return (
    <View {...rest} style={[styles.wrapper, { justifyContent }, rest.style]}>
      {arr.map(index => (
        <Dot key={index} isActive={active === index} />
      ))}
    </View>
  );
};
