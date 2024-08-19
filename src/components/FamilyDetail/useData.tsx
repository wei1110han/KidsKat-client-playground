import { Child } from '@/bus/child';
import { familyActions, familySelectors } from '@/bus/family';
import { User, userSelectors } from '@/bus/user';
import { ChildCard, ParentCard } from '@/components';
import { sortChildren } from '@/helpers';

import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { useActionMiddleware, useQueryRefresh, useSubscription } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Routes } from '@/navigation/helpers/Routes';

export const useData = (id: number) => {
  const [phone, setPhone] = useState('');
  const user = useSelector(userSelectors.getMe);

  const { checkThatUserIsSubscriptionKeeper } = useSubscription();

  const family = useSelector(familySelectors[id ? 'getDetail' : 'getMyDetail']);

  const navigation =
    useNavigation<FamilyScreenProps<Routes.FAMILY_DETAIL>['navigation']>();

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
    params: useMemo(() => (id ? { id } : {}), [id]),
  });

  const onOpenChildForm = useActionMiddleware((id: number) =>
    navigation.navigate(Routes.CHILD_FORM, { id }),
  );
  const onOpenUserForm = useActionMiddleware((id: number) =>
    navigation.navigate(Routes.USER_NAVIGATOR, { id }),
  );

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
              onPressEdit={() => onOpenUserForm(parent.id)}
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
            withTags
            key={child.id}
            child={child}
            onPressEdit={id ? undefined : () => onOpenChildForm(child.id)}
          />
        ),
      },
      {
        title: 'Pet',
        data: sortChildren(pets),
        renderComponent: (child: Child.Item, id: number) => {
          return (
            <ChildCard
              withTags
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

  return { sections, phone, setPhone };
};
