import { PropsWithChildren } from 'react';
import { TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { OPACITY } from '@/constants';

interface Props extends PropsWithChildren {
  onPress?: () => void;
}

export const Layout = ({ children, onPress }: Props) => {
  return (
    <TouchableOpacity
      disabled={!onPress}
      onPress={onPress}
      style={styles.wrapper}
      activeOpacity={OPACITY.ACTIVE}>
      {children}
    </TouchableOpacity>
  );
};
