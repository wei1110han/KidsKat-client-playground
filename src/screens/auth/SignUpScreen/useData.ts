import { Auth, authActions } from '@/bus/auth';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';

import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';
import { Schema } from 'yup';
import { COUNTRY_CODES } from '@/constants';
import { useNavigation } from '@react-navigation/native';
import { AuthScreenProps } from '@/navigation/AuthNavigator';
import { Routes } from '@/navigation';

export const useData = () => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('sign_up'));
  const navigation =
    useNavigation<AuthScreenProps<Routes.CONFIRM_PHONE>['navigation']>();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid, errors },
  } = useForm({
    defaultValues: {
      name: '',
      nickname: '',
      phone: {
        id: 1,
        number: '',
      },
    },

    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = ({ phone, accepted, ...rest }: Auth.SignUpForm) => {
    const country = COUNTRY_CODES.find(({ id }) => id === phone.id);

    if (!country) return;

    const data = {
      ...rest,
      phone: {
        number: phone.number || '',
        code: country.code,
      },
    };

    // dispatch(authActions.signUpAsync(data));

    navigation.navigate(Routes.CONFIRM_PHONE, {
      phone: `${data.phone.code}${data.phone.number}`,
    });
  };

  return {
    isDirty,
    isValid,
    control,
    onSubmit: handleSubmit(onSubmit),
    isLoading,
  };
};
