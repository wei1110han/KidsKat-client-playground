import { Child } from '@/bus/child';
import { familyActions, familySelectors } from '@/bus/family';
import { friendActions } from '@/bus/friend';
import { uiSelectors } from '@/bus/ui';
import { User, userSelectors } from '@/bus/user';
import { ChildCard, ParentCard } from '@/components';
import { isApiError } from '@/guards';
import { showToast, sortChildren } from '@/helpers';

import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { useAppDispatch, useQueryRefresh, useSubscription } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Routes } from '@/navigation/helpers/Routes';

export const useData = (id: number) => {
  const dispatch = useAppDispatch();

  const [phone, setPhone] = useState('');
  const user = useSelector(userSelectors.getMe);

  const { checkThatUserIsSubscriptionKeeper } = useSubscription();

  const family = useSelector(familySelectors[id ? 'getDetail' : 'getMyDetail']);
  const isLoading = useSelector(
    uiSelectors.getLoadings(['family', 'family_actions', 'friend_actions']),
  );

  const navigation =
    useNavigation<FamilyScreenProps<Routes.FAMILY_DETAIL>['navigation']>();

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
    params: useMemo(() => (id ? { id } : {}), []),
  });

  const sections = useMemo(() => {
    if (!family) return [];

    const kids: Child.Item[] = [];
    const pets: Child.Item[] = [];

    family.kids.forEach(item => {
      (item.type === 'KID' ? kids : pets).push(item);
    });

    return [
      {
        title: 'Parent | Planner',
        data: family.parents,
        renderComponent: (parent: User.Detail, id: number) => {
          return (
            <ParentCard
              key={parent.id}
              isMe={user?.id === parent.id}
              isSubscriptionKeeper={checkThatUserIsSubscriptionKeeper(
                parent.id,
              )}
              isCanEdit={!id}
              parent={parent}
              onPressEdit={() =>
                navigation.navigate(Routes.USER_NAVIGATOR, { id: parent.id })
              }
              onPhoneAction={setPhone}
            />
          );
        },
      },
      {
        title: 'Kid',
        data: sortChildren(kids),
        renderComponent: (child: Child.Item, id: number) => (
          <ChildCard
            key={child.id}
            child={child}
            onPressEdit={
              id
                ? undefined
                : () => navigation.navigate(Routes.CHILD_FORM, { id: child.id })
            }
          />
        ),
      },
      {
        title: 'Pet',
        data: sortChildren(pets),
        renderComponent: (child: Child.Item, id: number) => {
          return (
            <ChildCard
              key={child.id}
              child={child}
              onPressEdit={
                id
                  ? undefined
                  : () =>
                      navigation.navigate(Routes.CHILD_FORM, { id: child.id })
              }
            />
          );
        },
      },
    ].filter(({ data }) => data.length);
  }, [family, id, checkThatUserIsSubscriptionKeeper]);

  const onUnfriend = async () => {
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
        title: 'Family removed',
        type: 'info',
        position: 'bottom',
      });

      navigation.goBack();
    }
  };

  return { onUnfriend, family, isLoading, sections, phone, setPhone };
};
