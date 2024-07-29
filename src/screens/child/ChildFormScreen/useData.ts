import { Child, childActions, childSelectors } from '@/bus/child';
import { useForm } from 'react-hook-form';
import { useCreate } from './useCreate';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { TYPES } from './constants';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';
import { useUpdate } from './useUpdate';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ChildScreenProps } from '@/navigation';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { familySelectors } from '@/bus/family';
import { Routes } from '@/navigation/helpers/Routes';

interface Args {
  id?: number;
  navigateTo: keyof typeof Routes;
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

  const [isOpenedConfirmModal, setIsOpenedConfirmModal] = useState(false);

  const { onCreate } = useCreate(navigateTo);
  const { onUpdate, defaultValue } = useUpdate({ id, navigateTo });

  const family = useSelector(familySelectors.getMyDetail);
  const isLoadingAction = useSelector(uiSelectors.getLoading('child_actions'));
  const isLoading = useSelector(uiSelectors.getLoading('child'));

  const isFocused = useIsFocused();
  const navigation =
    useNavigation<ChildScreenProps<Routes.CHILD_FORM>['navigation']>();

  const [showedAlert, setShowedAlert] = useState({
    kid: false,
    pet: false,
  });

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
    reset,
    watch,
  } = useForm<Child.Form>({
    defaultValues: DEFAULT_VALUES,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (isAuth && !family?.kids.length) {
      const type = watch('type');
      if (type.id === 'PET' && !showedAlert.pet) {
        showToast({
          title: 'Your furry kids also want playdates :)',
          type: 'new_info',
          position: 'bottom',
          bottomOffset: 117,
          props: {
            icon: 'dog',
          },
        });

        return setShowedAlert(prev => ({ ...prev, pet: true }));
      }

      if (!showedAlert.kid) {
        showToast({
          title:
            'Grown-ups are big kids! You can add yourself to plan your own events:)',
          type: 'new_info',
          position: 'bottom',
          bottomOffset: 117,
          props: {
            icon: 'excited_face',
          },
        });
        setShowedAlert(prev => ({ ...prev, kid: true }));
      }
    }
  }, [isAuth, watch('type'), showedAlert]);

  useEffect(() => {
    if (isFocused) {
      reset(id ? defaultValue || DEFAULT_VALUES : DEFAULT_VALUES);
    }
  }, [defaultValue, isFocused, id]);

  const onSubmit = async (data: Child.Form) => (id ? onUpdate : onCreate)(data);

  const onRemove = async () => {
    if (id) {
      const response = await dispatch(
        childActions.removeItemAsync({ id }),
      ).unwrap();

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          bottomOffset: 158,
          type: 'error',
        });
      }

      navigation.navigate(navigateTo as never);
    }
  };

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
    isLoading: isLoading || isLoadingAction,
    isDirty,
    isValid,
    family,
    onRemove,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
  };
};
