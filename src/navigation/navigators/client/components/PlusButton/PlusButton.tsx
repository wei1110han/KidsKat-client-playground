import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/plus.svg';
import palette from '@/themes/palettes/light.palette';
import { useState } from 'react';
import { ConfirmModal, EventFormModal, GetUnlimitedModal } from '@/components';
import { useSelector } from 'react-redux';
import { userSelectors } from '@/bus/user';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';
import { HomeScreenProps } from '../../navigators';
import { subscriptionSelectors } from '@/bus/subscription';
import { useSubscription } from '@/hooks';

interface Props extends BottomTabBarButtonProps {}

export const PlusButton = ({ children, ...rest }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const user = useSelector(userSelectors.getMe);
  const { isSubscribed, isTrial } = useSubscription();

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
      {isSubscribed || isTrial || (user?.eventsCount || 0) < 1 ? (
        <EventFormModal onClose={() => setIsOpened(false)} visible={isOpened} />
      ) : (
        <GetUnlimitedModal
          visible={isOpened}
          onClose={() => setIsOpened(false)}
        />
      )}
    </>
  );
};
