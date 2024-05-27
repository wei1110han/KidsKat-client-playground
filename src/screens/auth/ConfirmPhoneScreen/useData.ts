import { authActions } from '@/bus/auth';

import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { AuthScreenProps, AuthStackParamList } from '@/navigation';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Routes } from '@/navigation/helpers/Routes';

const MINUTE = 60000;

type Args = AuthStackParamList[Routes.CONFIRM_PHONE] & {
  isFromUser?: boolean;
};

export const useData = ({ phone, isSignUp, isFromUser, parentId }: Args) => {
  const dispatch = useAppDispatch();
  const [error, setError] = useState('');

  const [counter, setCounter] = useState(0);

  const navigation =
    useNavigation<AuthScreenProps<Routes.CONFIRM_PHONE>['navigation']>();

  const [canResend, setCanResend] = useState(false);

  const isLoading = useSelector(uiSelectors.getLoading('validate_code'));

  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!canResend) {
      timer.current = setTimeout(() => {
        setCanResend(true);
      }, MINUTE);

      return () => {
        timer.current && clearInterval(timer.current);
      };
    }
  }, [canResend]);

  const onResend = async () => {
    if (counter > 1) return;

    setCanResend(false);
    dispatch(authActions.resendCodeAsync({ phoneNumber: phone }));
    setCounter(prev => prev + 1);
  };
  const onConfirm = async (verificationCode: string) => {
    const [code, ...phoneNumberArr] = phone.split(' ');
    const phoneNumber = phoneNumberArr.join('');

    const response = await dispatch(
      authActions.validateCodeAsync({
        code: verificationCode,
        phoneNumber: `${code} ${phoneNumber.replace(/\D/g, '')}`,
        parentId,
        isFromUser,
      }),
    ).unwrap();

    if (isApiError(response)) {
      return setError(response.error.message);
    }

    if (isFromUser) {
      navigation.goBack();
      return navigation.goBack();
    }

    if (isSignUp) {
      return navigation.reset({
        routes: [
          {
            name: Routes.CHILD_NAVIGATOR,
            params: { screen: Routes.CHILD_FORM },
          },
        ],
      });
    }

    navigation.reset({
      routes: [{ name: Routes.CLIENT_NAVIGATOR }],
    });
  };

  return {
    canResend,
    onResend,
    onConfirm,
    isLoading,
    error,
    setError,
    counter,
  };
};
