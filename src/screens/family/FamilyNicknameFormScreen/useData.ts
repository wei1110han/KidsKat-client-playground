import { Family, familyActions, familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { schema } from './validate';

const DEFAULT_VALUES = {
  nickname: '',
};

export const useData = () => {
  const dispatch = useAppDispatch();

  const family = useSelector(familySelectors.getMyDetail);
  const isLoading = useSelector(uiSelectors.getLoading('family_actions'));

  const navigation = useNavigation();

  const {
    handleSubmit,
    control,
    formState: { isDirty },
    reset,
  } = useForm<Family.ReqUpdateMyDetail>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    reset(family ? { nickname: family.nickname } : DEFAULT_VALUES);
  }, [family]);

  const onSubmit = async (data: Family.ReqUpdateMyDetail) => {
    const response = await dispatch(
      familyActions.updateMyDetailAsync(data),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }

    navigation.goBack();
  };

  return { onSubmit: handleSubmit(onSubmit), control, isDirty, isLoading };
};
