import { Support, supportActions } from '@/bus/support';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useAppDispatch } from '@/hooks';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useNavigation } from '@react-navigation/native';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';

import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { Routes } from '@/navigation/helpers/Routes';

const DEFAULT_VALUES: Support.Form = {
  email: '',
  message: '',
};

export const useData = () => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('support_actions'));

  const navigation =
    useNavigation<ProfileScreenProps<Routes.SUPPORT_FORM>['navigation']>();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<Support.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = async (data: Support.Form) => {
    const { email, ...rest } = data;

    const response = await dispatch(
      supportActions.createContactUsAsync(!email?.trim() ? rest : data),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }

    showToast({
      type: 'info',
      title:
        'Thank you for reaching out!\nWe’ll review your message carefully and get back to you if needed.',
      props: {
        icon: 'excited_face',
      },
    });

    navigation.goBack();
  };

  return {
    isValid,
    isDirty,
    onSubmit: handleSubmit(onSubmit),
    control,
    isLoading,
  };
};
