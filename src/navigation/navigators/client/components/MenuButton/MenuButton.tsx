import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Pressable } from 'react-native';
import { ProfileMenuModal } from './components';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';
import { HomeScreenProps } from '../../navigators/HomeNavigator';
import { useData } from './useData';
import { HIT_SLOP } from '@/constants';

type Props = BottomTabBarButtonProps;

export const MenuButton = ({ children, style, ...rest }: Props) => {
  const navigation =
    useNavigation<HomeScreenProps<Routes.HOME>['navigation']>();
  const { setIsOpened, isOpened } = useData();

  return (
    <>
      <Pressable
        style={style}
        onPress={() => setIsOpened(true)}
        hitSlop={rest.accessibilityState?.selected ? undefined : HIT_SLOP}>
        {children}
      </Pressable>
      <ProfileMenuModal
        onOpenFriends={() => navigation.navigate(Routes.FRIEND_NAVIGATOR)}
        onOpenFamilyDetail={() =>
          navigation.navigate(Routes.FAMILY_NAVIGATOR, { id: 0 })
        }
        onOpenSettings={() =>
          navigation.navigate(Routes.PROFILE_NAVIGATOR, {
            screen: Routes.PROFILE_SETTINGS,
          })
        }
        isOpened={isOpened}
        onClose={() => setIsOpened(false)}
      />
    </>
  );
};
