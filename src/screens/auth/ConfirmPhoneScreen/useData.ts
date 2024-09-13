import { authActions } from '@/bus/auth';

import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { AuthScreenProps, AuthStackParamList } from '@/navigation';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useAsyncStorage } from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Routes } from '@/navigation/helpers/Routes';
import { showToast } from '@/helpers';
import { dateHandler } from '@/lib';

const MINUTE = 60000;
const ONE_HOUR = MINUTE * 60;

type Args = AuthStackParamList[Routes.CONFIRM_PHONE] & {
  isFromUser?: boolean;
};

export const useData = ({ phone, isSignUp, isFromUser, parentId }: Args) => {
  const dispatch = useAppDispatch();

  const [error, setError] = useState('');
  const [canResend, setCanResend] = useState(false);
  const [counter, setCounter] = useState(0);
  const [attempt, setAttempt] = useState(0);

  const navigation =
    useNavigation<AuthScreenProps<Routes.CONFIRM_PHONE>['navigation']>();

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

  const isFocused = useIsFocused();

  useEffect(() => {
    if (!counter && isFocused) {
      const timer = setTimeout(() => setCounter(0), ONE_HOUR);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [isFocused, counter]);

  const onResend = useActionMiddleware(async () => {
    if (counter > 2) {
      showToast({
        title: "You've reached the 3-attempt limit.\nPlease retry in 1 hour.",
        type: 'error',
        position: 'bottom',
      });
      return setCounter(counter + 1);
    }

    setCanResend(false);
    dispatch(authActions.resendCodeAsync({ phoneNumber: phone }));
    setCounter(prev => prev + 1);
  });

  const onConfirm = useActionMiddleware(async (verificationCode: string) => {
    const { getItem, setItem, removeItem } = useAsyncStorage('CONFIRM_ATTEMPT');
    const [code, ...phoneNumberArr] = phone.split(' ');
    const phoneNumber = phoneNumberArr.join('');
    const showErrorAttemptToast = () =>
      showToast({
        title: "You've reached the 3-attempt limit.\nPlease retry in 1 hour.",
        type: 'error',
        position: 'bottom',
      });

    const confirmAttemptDate = await getItem();
    if (
      confirmAttemptDate &&
      !dateHandler.compare(
        new Date(),
        dateHandler.createDate(confirmAttemptDate),
      ).secondDateIsEarlier
    ) {
      await removeItem();
    } else if (confirmAttemptDate) {
      setAttempt(0);
      return showErrorAttemptToast();
    }

    if (attempt === 3) {
      await setItem(dateHandler.addMinutes(new Date(), 1).toString());
      return showErrorAttemptToast();
    }

    const response = await dispatch(
      authActions.validateCodeAsync({
        code: verificationCode,
        phoneNumber: `${code} ${phoneNumber.replace(/\D/g, '')}`,
        parentId,
        isFromUser,
      }),
    ).unwrap();

    if (isApiError(response)) {
      setAttempt(prev => prev + 1);
      return showToast({
        title: response.error.message,
        type: 'error',
      });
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
  });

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
