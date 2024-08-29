import { User, userActions, userSelectors } from '@/bus/user';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useEffect, useMemo, useState } from 'react';
import { useCreate } from './useCreate';
import { useUpdate } from './useUpdate';
import { useSelector } from 'react-redux';
import { familySelectors } from '@/bus/family';
import { useActionMiddleware, useAppDispatch, useModalState } from '@/hooks';
import { UserScreenProps } from '@/navigation/navigators/client/navigators';

import { useNavigation } from '@react-navigation/native';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { Routes } from '@/navigation/helpers/Routes';
import { uiSelectors } from '@/bus/ui';

const DEFAULT_VALUES = {
  name: '',
  phone: {
    id: 1,
    number: '',
  },
};

interface Args {
  id: number;
}

export const useData = ({ id }: Args) => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('user_actions'));
  const user = useSelector(userSelectors.getMe);

  const { defaultValues, onUpdate } = useUpdate(id);
  const { onCreate } = useCreate();

  const navigation =
    useNavigation<UserScreenProps<Routes.USER_FORM>['navigation']>();

  const family = useSelector(familySelectors.getMyDetail);
  const [isOpenedConfirmModal, setIsOpenedConfirmModal] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  const {
    control,
    handleSubmit,
    reset,
    resetField,
    formState: { isDirty, isValid },
  } = useForm<User.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  useEffect(() => {
    if (id) {
      return reset(defaultValues || DEFAULT_VALUES);
    }

    reset(DEFAULT_VALUES);
  }, [defaultValues]);

  const isLastParent = useMemo(() => family?.parents.length === 1, [family]);

  const onRemove = useActionMiddleware(async () => {
    if (id) {
      const response = await dispatch(
        userActions.removeItemAsync({ id }),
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

      navigation.goBack();

      if (isLastParent) {
        showToast({
          title: 'Your account and data have been successfully deleted.',
          type: 'info',
          position: 'bottom',
          props: {
            icon: 'excited_face',
          },
        });
      }
    }
  });

  return {
    control,
    onSubmit: handleSubmit(useActionMiddleware(id ? onUpdate : onCreate)),
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
    isDirty,
    isValid,
    isLastParent,
    onRemove,
    isLoading,
    resetField,
    user,
  };
};
