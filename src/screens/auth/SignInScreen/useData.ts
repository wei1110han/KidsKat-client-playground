import { Auth, authActions } from '@/bus/auth';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { COUNTRY_CODES } from '@/constants';
import { useNavigation } from '@react-navigation/native';
import { AuthScreenProps } from '@/navigation';
import { showToast } from '@/helpers';
import { Routes } from '@/navigation/helpers/Routes';

export const useData = () => {
  const dispatch = useAppDispatch();
  const isLoading = useSelector(uiSelectors.getLoading('sign_in'));

  const navigation =
    useNavigation<AuthScreenProps<Routes.SIGN_IN>['navigation']>();

  const {
    control,
    handleSubmit,
    resetField,
    formState: { isDirty, isValid },
  } = useForm<Auth.SignInForm>({
    defaultValues: {
      phone: {
        id: 0,
        number: '',
      },
    },
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = useActionMiddleware(async ({ phone }: Auth.SignInForm) => {
    const country = COUNTRY_CODES.find(({ id }) => id === phone.id);

    if (!country) return;

    const response = await dispatch(
      authActions.signInAsync({
        phoneNumber: `${country.code} ${phone.number?.replace(/\D/g, '')}`,
      }),
    ).unwrap();

    const phoneNumber = `${country.code} ${phone.number}`;

    if (!response) {
      return navigation.navigate(Routes.CONFIRM_PHONE, {
        phone: phoneNumber,
      });
    }

    showToast({ title: response.error.message, type: 'error' });
  });

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
    isDirty,
    isValid,
    isLoading,
    resetField,
  };
};
