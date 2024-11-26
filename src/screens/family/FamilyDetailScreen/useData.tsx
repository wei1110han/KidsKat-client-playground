import { familySelectors } from '@/bus/family';
import { friendActions } from '@/bus/friend';
import { uiSelectors } from '@/bus/ui';

import { isApiError } from '@/guards';
import { showToast } from '@/helpers';

import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';

import { useSelector } from 'react-redux';
import { Routes } from '@/navigation/helpers/Routes';

export const useData = (id: number) => {
  const dispatch = useAppDispatch();

  const family = useSelector(familySelectors[id ? 'getDetail' : 'getMyDetail']);
  const isLoading = useSelector(
    uiSelectors.getLoadings(['family', 'family_actions', 'friend_actions']),
  );

  const navigation =
    useNavigation<FamilyScreenProps<Routes.FAMILY_DETAIL>['navigation']>();

  const onUnfriend = useActionMiddleware(async () => {
    if (id) {
      const response = await dispatch(
        friendActions.removeItemAsync({ id }),
      ).unwrap();

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          position: 'bottom',
          type: 'error',
        });
      }

      showToast({
        title: 'Friend removed',
        position: 'bottom',
        type: 'info',
        props: {
          icon: 'excited_face',
          hasAdditionalMargin: true,
        },
      });

      navigation.goBack();
    }
  });

  return { onUnfriend, family, isLoading };
};
