import { Child, childActions } from '@/bus/child';
import { useForm } from 'react-hook-form';
import { useCreate } from './useCreate';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { TYPES } from './constants';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';
import { useUpdate } from './useUpdate';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import { ChildScreenProps } from '@/navigation';
import { isApiError } from '@/guards';
import { isEmptyObj, showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch, useModalState } from '@/hooks';
import { familySelectors } from '@/bus/family';
import { Routes } from '@/navigation/helpers/Routes';
import { isUndefined } from '@/helpers/isUndefined';

interface Args {
  id?: number;
  navigateTo?: keyof typeof Routes;
  isAuth?: boolean;
}

const DEFAULT_VALUES = {
  name: '',
  age: 0,
  type: TYPES[0],
  avatar: 0,
};
export const useData = ({ id, navigateTo, isAuth }: Args) => {
  const dispatch = useAppDispatch();

  const [isOpenedConfirmModal, setIsOpenedConfirmModal] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  const { onCreate } = useCreate({ navigateTo, isAuth });
  const { onUpdate, defaultValue } = useUpdate({ id, navigateTo });

  const family = useSelector(familySelectors.getMyDetail);
  const isLoadingAction = useSelector(uiSelectors.getLoading('child_actions'));
  const isLoading = useSelector(uiSelectors.getLoading('child'));

  const isFocused = useIsFocused();
  const navigation =
    useNavigation<ChildScreenProps<Routes.CHILD_FORM>['navigation']>();
  const [isHaveChildren, setIsHaveChildren] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid, errors },
    reset,
  } = useForm<Child.Form>({
    defaultValues: DEFAULT_VALUES,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (isFocused) {
      reset(id ? defaultValue || DEFAULT_VALUES : DEFAULT_VALUES);
      if (family?.kids?.length) {
        setIsHaveChildren(true);
      }
    }
  }, [id, defaultValue, isFocused, family?.kids?.length]);

  const hasErrors = !isEmptyObj(errors);

  const onSubmit = useActionMiddleware((data: Child.Form) =>
    (id ? onUpdate : onCreate)(data),
  );

  const customSubmit = useCallback(() => {
    if (!isDirty && !isValid && isUndefined(id) && !isHaveChildren) {
      return () => {
        showToast({
          title:
            'Please add at least one kid or pet. You can add yourself as a kid to plan your own events!',
          type: 'error',
          position: 'bottom',
          props: {
            icon: 'excited_face',
          },
        });
      };
    }
    return handleSubmit(onSubmit);
  }, [isValid, isDirty, onSubmit, handleSubmit, id, isHaveChildren]);

  const onRemove = useActionMiddleware(async () => {
    if (!id) return;

    try {
      const response = await dispatch(
        childActions.removeItemAsync({ id }),
      ).unwrap();

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          type: 'error',
          position: 'bottom',
          props: {
            icon: response.error.isInternalError ? 'dog' : 'excited_face',
          },
        });
      }

      return navigateTo
        ? navigation.navigate(navigateTo as never)
        : navigation.goBack();
    } catch (e) {
      showToast({
        title:
          'We are sorry that something went wrong on our end. Please try again later.',
        type: 'error',
        position: 'bottom',
        props: { icon: 'dog' },
      });
    }
  });

  return {
    control,
    onSubmit: customSubmit(),
    isLoading: isLoading || isLoadingAction,
    isDirty,
    isValid,
    isHaveChildren,
    hasErrors,
    family,
    onRemove,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
  };
};
