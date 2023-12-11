import { authActions } from '@/bus/auth';
import { familyActions } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { AuthScreenProps, AuthStackParamList, Routes } from '@/navigation';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { parse } from 'libphonenumber-js';
import { COUNTRY_CODES } from '@/constants';

const MINUTE = 60000;

type Args = AuthStackParamList[Routes.CONFIRM_PHONE] & {
  isFromUser?: boolean;
};

export const useData = ({ phone, isSignUp, isFromUser, parentId }: Args) => {
  const dispatch = useAppDispatch();
  const [error, setError] = useState('');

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
    setCanResend(false);
    dispatch(authActions.resendCodeAsync({ phoneNumber: phone }));
  };
  const onConfirm = async (verificationCode: string) => {
    const [code, ...phoneNumberArr] = phone.split(' ');
    const phoneNumber = phoneNumberArr.join('');

    const response = await dispatch(
      authActions.validateCodeAsync({
        verificationCode: +verificationCode,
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

  return { canResend, onResend, onConfirm, isLoading, error, setError };
};
