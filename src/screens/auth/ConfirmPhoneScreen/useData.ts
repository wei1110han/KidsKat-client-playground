import { authActions } from '@/bus/auth';
import { uiSelectors } from '@/bus/ui';
import { AuthStackParamList } from '@/navigation/AuthNavigator';
import { useAppDispatch } from '@/store';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

const MINUTE = 60000;

export const useData = ({ phone }: AuthStackParamList['CONFIRM_PHONE']) => {
  const dispatch = useAppDispatch();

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
    dispatch(authActions.resendCodeAsync({ phone }));
  };
  const onConfirm = async (code: string) => {
    dispatch(authActions.validateCodeAsync({ code, phone }));
  };

  return { canResend, onResend, onConfirm, isLoading };
};
