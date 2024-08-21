import { Family, familyActions, familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { yupResolver } from '@hookform/resolvers/yup';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useEffect, useRef } from 'react';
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

  const setRef = useRef(false);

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
    if (!setRef.current) {
      reset(family ? { nickname: family.nickname } : DEFAULT_VALUES);
      setRef.current = true;
    }
  }, [family]);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      setRef.current = false;
    }
  }, [isFocused]);

  const onSubmit = useActionMiddleware(
    async (data: Family.ReqUpdateMyDetail) => {
      const response = await dispatch(
        familyActions.updateMyDetailAsync(data),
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

      navigation.goBack();
    },
  );

  return { onSubmit: handleSubmit(onSubmit), control, isDirty, isLoading };
};
