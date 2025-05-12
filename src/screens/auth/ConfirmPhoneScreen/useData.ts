import moment from 'moment-timezone';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useAsyncStorage } from '@react-native-async-storage/async-storage';

import { authActions } from '@/bus/auth';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { AuthScreenProps, AuthStackParamList } from '@/navigation';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { Routes } from '@/navigation/helpers/Routes';
import { showToast } from '@/helpers';
import { dateHandler } from '@/lib';

const MINUTE = 60000;
const ONE_HOUR = MINUTE * 60;
const CONFIRM_ATTEMPT_KEY = 'CONFIRM_ATTEMPT';

type Args = AuthStackParamList[Routes.CONFIRM_PHONE] & {
  isFromUser?: boolean;
};

const showErrorAttemptToast = () =>
  showToast({
    title: "You've reached the 3-attempt limit.\nPlease retry in 1 hour.",
    type: 'error',
    position: 'bottom',
  });

export const useData = ({ phone, isSignUp, isFromUser, parentId }: Args) => {
  const { getItem, setItem } = useAsyncStorage(CONFIRM_ATTEMPT_KEY);
  const dispatch = useAppDispatch();

  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [canResend, setCanResend] = useState(false);
  const [canSend, setCanSend] = useState(true);
  const [counter, setCounter] = useState(0);
  const [attempt, setAttempt] = useState(0);

  const navigation =
    useNavigation<AuthScreenProps<Routes.CONFIRM_PHONE>['navigation']>();

  const isLoading = useSelector(uiSelectors.getLoading('validate_code'));

  const timer = useRef<ReturnType<typeof setTimeout>>();

  const checkThatUserCanReTrySignIn = async () => {
    const confirmAttemptDate = await getItem();

    const forbidden = moment(confirmAttemptDate).isAfter();

    if (forbidden) {
      setCanResend(false);
      setCanSend(false);
      setTimeLeft(confirmAttemptDate!);
    } else {
      setCanSend(true);
    }
  };

  useEffect(() => {
    checkThatUserCanReTrySignIn();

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
      showErrorAttemptToast();
      return setCounter(counter + 1);
    }

    setCanResend(false);
    dispatch(authActions.resendCodeAsync({ phoneNumber: phone }));
    setCounter(prev => prev + 1);
  });

  const checkThatUserCanSendCode = useCallback(async () => {
    const confirmAttemptDate = await getItem();

    const updateAttemptDate = async () => {
      // FIXME: change ot to 1 hour
      await setItem(dateHandler.addMinutes(new Date(), 2).toISOString());
      const attemptDate = await getItem();

      setTimeLeft(attemptDate!);
      setCanSend(false);
      setCanResend(false);
      showErrorAttemptToast();
      setAttempt(0);

      return false;
    };

    if (!confirmAttemptDate) {
      setAttempt(prev => prev + 1);

      if (attempt > 2) {
        return await updateAttemptDate();
      }

      return true;
    }

    const forbidden = moment(confirmAttemptDate).isAfter();

    if (forbidden) {
      showErrorAttemptToast();
      setTimeLeft(confirmAttemptDate!);
      setCanSend(false);
      return false;
    }

    if (attempt > 2) {
      return await updateAttemptDate();
    }

    setAttempt(prev => prev + 1);

    return true;
  }, [attempt]);

  const onConfirm = useActionMiddleware(async (verificationCode: string) => {
    const [code, ...phoneNumberArr] = phone.split(' ');
    const phoneNumber = phoneNumberArr.join('');

    const canProceed = await checkThatUserCanSendCode();

    if (!canProceed) return;

    const response = await dispatch(
      authActions.validateCodeAsync({
        code: verificationCode,
        phoneNumber: `${code} ${phoneNumber.replace(/\D/g, '')}`,
        parentId,
        isFromUser,
      }),
    ).unwrap();

    if (isApiError(response)) {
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
    canSend,
    onConfirm,
    isLoading,
    counter,
    error,
    setError,
    timeLeft,
  };
};
