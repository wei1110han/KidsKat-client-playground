import { useModalState } from '@/hooks';
import { Routes } from '@/navigation/helpers/Routes';
import { AppScreenProps } from '@/navigation/navigators/AppNavigator';
import { useNavigation } from '@react-navigation/native';
import { ClientScreenProps } from '../..';

type NavigationProps = AppScreenProps<Routes.FRIEND_NAVIGATOR>['navigation'] &
  ClientScreenProps<Routes.FAMILY_NAVIGATOR>['navigation'] &
  AppScreenProps<Routes.PROFILE_NAVIGATOR>['navigation'];

export const useData = () => {
  const navigation = useNavigation<NavigationProps>();

  const [isOpened, setIsOpened] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  const openModal = () => setIsOpened(true);

  const closeModal = () => setIsOpened(false);

  const handleOpenFriends = () => navigation.navigate(Routes.FRIEND_NAVIGATOR);

  const handleOpenFamilyDetail = () =>
    navigation.navigate(Routes.FAMILY_NAVIGATOR, { id: 0 });

  const handleOpenSettings = () =>
    navigation.navigate(Routes.PROFILE_NAVIGATOR, {
      screen: Routes.PROFILE_SETTINGS,
    });

  return {
    isOpened,
    openModal,
    closeModal,
    handleOpenFriends,
    handleOpenFamilyDetail,
    handleOpenSettings,
  };
};
