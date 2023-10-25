import { PropsWithChildren } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

interface Props extends PropsWithChildren {
  onPress?: () => void;
}

export const Layout = ({ children, onPress }: Props) => {
  return onPress ? (
    <TouchableOpacity style={styles.wrapper} activeOpacity={0.6}>
      {children}
    </TouchableOpacity>
  ) : (
    <View style={styles.wrapper}>{children}</View>
  );
};
