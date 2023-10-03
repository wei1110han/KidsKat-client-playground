import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/plus.svg';
import palette from '@/themes/palettes/light.palette';

interface Props extends BottomTabBarButtonProps {}

export const PlusButton = ({ children, ...rest }: Props) => {
  console.log(rest.style);

  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.6}
      style={[rest.style, styles.wrapper]}>
      <View style={styles.content}>
        <PlusIcon color={palette.colors.black} />
      </View>
    </TouchableOpacity>
  );
};
