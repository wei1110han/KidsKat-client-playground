import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/plus.svg';
import palette from '@/themes/palettes/light.palette';
import { useState } from 'react';
import { CreateEventModal } from '@/redux-components';

interface Props extends BottomTabBarButtonProps {}

export const PlusButton = ({ children, ...rest }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <>
      <TouchableOpacity
        {...rest}
        onPress={() => setIsOpened(true)}
        activeOpacity={0.6}
        style={[rest.style, styles.wrapper]}>
        <View style={styles.content}>
          <PlusIcon color={palette.colors.black} />
        </View>
      </TouchableOpacity>

      <CreateEventModal onClose={() => setIsOpened(false)} visible={isOpened} />
    </>
  );
};
