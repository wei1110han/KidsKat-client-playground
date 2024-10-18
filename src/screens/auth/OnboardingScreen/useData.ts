import { useSelector } from 'react-redux';

import { onboardingActions } from '@/bus/onboarding';
import { userSelectors } from '@/bus/user';
import { AppScreenProps } from '@/navigation';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';

export const useData = () => {
  const dispatch = useAppDispatch();
  const user = useSelector(userSelectors.getMe);

  console.log(user);
  const navigation =
    useNavigation<AppScreenProps<Routes.ONBOARDING>['navigation']>();

  const onStart = () => {
    if (!user) return;
    navigation.reset({
      index: 0,
      routes: [{ name: Routes.CLIENT_NAVIGATOR }],
    });
    dispatch(onboardingActions.updateItems(user.id));
  };

  return { onStart };
};
