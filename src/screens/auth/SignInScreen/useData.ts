import { Auth, authActions } from '@/bus/auth';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useAppDispatch } from '@/store';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { COUNTRY_CODES } from '@/constants';

export const useData = () => {
  const dispatch = useAppDispatch();
  const isLoading = useSelector(uiSelectors.getLoading('sign_in'));

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<Auth.SignInForm>({
    defaultValues: {
      phone: {
        id: 1,
        number: '',
      },
    },
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = ({ phone }: Auth.SignInForm) => {
    const country = COUNTRY_CODES.find(({ id }) => id === phone.id);

    if (!country) return;

    const data = {
      phone: {
        number: phone.number || '',
        code: country.code,
      },
    };

    dispatch(authActions.signInAsync(data));
  };

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
    isDirty,
    isValid,
    isLoading,
  };
};
