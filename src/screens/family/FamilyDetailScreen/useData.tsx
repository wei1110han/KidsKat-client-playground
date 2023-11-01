import { Child } from '@/bus/child';
import { familyActions, familySelectors } from '@/bus/family';
import { friendActions } from '@/bus/friend';
import { uiSelectors } from '@/bus/ui';
import { User } from '@/bus/user';
import { ChildCard, ParentCard } from '@/components';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { Routes } from '@/navigation';
import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = (id: number) => {
  const dispatch = useAppDispatch();

  const family = useSelector(familySelectors[id ? 'getDetail' : 'getMyDetail']);
  const isLoading = useSelector(
    uiSelectors.getLoadings(['family', 'family_actions', 'friend_actions']),
  );

  const navigation =
    useNavigation<FamilyScreenProps<Routes.FAMILY_DETAIL>['navigation']>();

  const bootstrap = useCallback(() => {
    dispatch(familyActions.fetchDetailAsync(id ? { id } : {}));
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const sections = useMemo(() => {
    if (!family) return [];

    const kids: Child.Item[] = [];
    const pets: Child.Item[] = [];

    family.kids.forEach(item => {
      (item.type === 'KID' ? kids : pets).push(item);
    });

    return [
      {
        title: 'Parents',
        id: 0,
        data: family.parents,
        renderComponent: (parent: User.Detail, id: number) => (
          <ParentCard
            isCanEdit={!id}
            parent={parent}
            onPressEdit={() =>
              navigation.navigate(Routes.USER_NAVIGATOR, { id: parent.id })
            }
          />
        ),
      },
      {
        title: 'Kids',
        id: 1,
        data: kids,
        renderComponent: (child: Child.Item, id: number) => (
          <ChildCard
            isCanEdit={!id}
            child={child}
            onPressEdit={() =>
              navigation.navigate(Routes.CHILD_FORM, { id: child.id })
            }
          />
        ),
      },
      {
        title: 'Pets',
        id: 2,
        data: pets,
        renderComponent: (child: Child.Item, id: number) => (
          <ChildCard
            isCanEdit={!id}
            child={child}
            onPressEdit={() => navigation.navigate(Routes.CHILD_FORM, { id })}
          />
        ),
      },
    ].filter(({ data }) => data.length);
  }, [family]);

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

      navigation.goBack();
    }
  };

  return { onUnfriend, family, isLoading, sections };
};
