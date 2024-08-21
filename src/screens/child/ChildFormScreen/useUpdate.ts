import { Child, childActions, childSelectors } from '@/bus/child';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { TYPES } from './constants';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { ChildScreenProps } from '@/navigation';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';

interface Args {
  id?: number;
  navigateTo?: keyof typeof Routes;
}

export const useUpdate = ({ id, navigateTo }: Args) => {
  const dispatch = useAppDispatch();

  const detail = useSelector(childSelectors.getDetail);
  const navigation =
    useNavigation<ChildScreenProps<Routes.CHILD_FORM>['navigation']>();

  const isFocused = useIsFocused();

  useEffect(() => {
    if (!isFocused) {
      dispatch(childActions.clearDetail());
    }
  }, [isFocused]);

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(childActions.clearDetail());
      dispatch(childActions.fetchDetailAsync({ id }));
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const onUpdate = async ({ type, age, ...rest }: Child.Form) => {
    if (!id) return;
    const response = await dispatch(
      childActions.updateItemAsync({
        data: {
          ...rest,
          type: type.id,
          birthYear: new Date().getFullYear() - age,
        },
        id,
      }),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });
    }

    navigateTo ? navigation.navigate(navigateTo as never) : navigation.goBack();
  };

  const defaultValue = useMemo(
    () =>
      detail
        ? {
            name: detail.name,
            age: new Date().getFullYear() - detail.birthYear,
            type: TYPES.find(({ id }) => detail.type === id) || TYPES[0],
            avatar: detail.avatar,
          }
        : null,
    [detail],
  );

  return { onUpdate, defaultValue };
};
