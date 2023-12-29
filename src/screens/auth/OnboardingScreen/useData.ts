import { onboardingActions } from '@/bus/onboarding';
import { userSelectors } from '@/bus/user';
import { AppScreenProps } from '@/navigation';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useRef, useState } from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';
import { Routes } from '@/navigation/helpers/Routes';

const LAST_SLIDE_INDEX = 3;

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);

  const [active, setActive] = useState(0);
  const ref = useRef<ScrollView>(null);

  const { width } = useWindowDimensions();
  const navigation =
    useNavigation<AppScreenProps<Routes.ONBOARDING>['navigation']>();

  const onNext = () => {
    if (!user) return;
    setActive(active => {
      const nextActive = active + 1;

      if (nextActive === LAST_SLIDE_INDEX) {
        navigation.reset({
          index: 0,
          routes: [{ name: Routes.CLIENT_NAVIGATOR }],
        });
        dispatch(onboardingActions.updateItems(user.id));
        return active;
      }

      const offset = width * nextActive;

      ref.current?.scrollTo({ x: offset, animated: true });

      return nextActive;
    });
  };

  return { active, ref, onNext, setActive };
};
