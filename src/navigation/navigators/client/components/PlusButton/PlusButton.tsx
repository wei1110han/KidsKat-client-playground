import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/plus.svg';
import palette from '@/themes/palettes/light.palette';
import { useState } from 'react';
import { ConfirmModal, EventFormModal } from '@/components';
import { useSelector } from 'react-redux';
import { userSelectors } from '@/bus/user';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';
import { HomeScreenProps } from '../../navigators';
import { subscriptionSelectors } from '@/bus/subscription';

interface Props extends BottomTabBarButtonProps {}

export const PlusButton = ({ children, ...rest }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const user = useSelector(userSelectors.getDetail);

  const isSubscribed = useSelector(subscriptionSelectors.getIsBought);

  const navigation =
    useNavigation<HomeScreenProps<Routes.HOME>['navigation']>();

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
      {isSubscribed || (user?.eventsCount || 0) < 1 ? (
        <EventFormModal onClose={() => setIsOpened(false)} visible={isOpened} />
      ) : (
        <ConfirmModal
          visible={isOpened}
          onSubmit={() =>
            navigation.navigate(Routes.PROFILE_NAVIGATOR, {
              screen: Routes.SUBSCRIPTION,
            })
          }
          buttonTitle="Subscribe"
          title={`You can't create 2 or more events to not be subscribed`}
          onClose={() => setIsOpened(false)}
        />
      )}
    </>
  );
};
