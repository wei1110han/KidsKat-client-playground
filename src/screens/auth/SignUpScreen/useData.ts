import { Auth, authActions } from '@/bus/auth';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/hooks';

import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';

import { COUNTRY_CODES } from '@/constants';
import { useNavigation } from '@react-navigation/native';
import { AuthScreenProps } from '@/navigation';

import { showToast } from '@/helpers';
import { Routes } from '@/navigation/helpers/Routes';

export const useData = () => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('sign_up'));
  const navigation =
    useNavigation<AuthScreenProps<Routes.CONFIRM_PHONE>['navigation']>();

  const {
    control,
    handleSubmit,
    resetField,
    formState: { isDirty, isValid, errors },
  } = useForm({
    defaultValues: {
      name: '',
      nickname: '',
      accepted: false,
      phone: {
        id: 0,
        number: '',
      },
    },

    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = async ({ phone, accepted, ...rest }: Auth.SignUpForm) => {
    const country = COUNTRY_CODES.find(({ id }) => id === phone.id);

    if (!country) return;

    const data = {
      ...rest,
      phone: {
        number: phone.number?.replace(/\D/g, '') || '',
        code: country.code,
      },
    };

    const response = await dispatch(authActions.signUpAsync(data)).unwrap();

    if (!response) {
      return navigation.navigate(Routes.CONFIRM_PHONE, {
        phone: `${data.phone.code} ${phone.number}`,
        isSignUp: true,
      });
    }

    showToast({
      title: response.error.message,
      bottomOffset: 112,
      type: 'error',
    });
  };

  return {
    isDirty,
    isValid,
    control,
    onSubmit: handleSubmit(onSubmit),
    isLoading,
    resetField,
  };
};
