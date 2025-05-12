import { useCallback, useEffect, useRef, useState } from 'react';
import { useAsyncStorage } from '@react-native-async-storage/async-storage';
import { useForm } from 'react-hook-form';
import moment from 'moment-timezone';
import { yupResolver } from '@hookform/resolvers/yup';
import { Group } from '@/bus/group';
import { showToast } from '@/helpers';
import { dateHandler } from '@/lib';
import { schema } from './validate';

const MINUTE = 60000;
const ONE_HOUR = MINUTE * 59;
const CONNECT_ATTEMPT_KEY = 'CONNECT_ATTEMPT';
const DEFAULT_VALUES: Group.JoinForm = {
  passcode: '',
};

interface Args {
  onConnect: (passcode: number) => Promise<void>;
}

const showErrorAttemptToast = () =>
  showToast({
    title: "You've reached the 3-attempt limit.\nPlease retry in 1 hour.",
    type: 'error',
    position: 'bottom',
  });

export const useData = ({ onConnect }: Args) => {
  const { getItem, setItem } = useAsyncStorage(CONNECT_ATTEMPT_KEY);
  const [timeLeft, setTimeLeft] = useState('');
  const [canResend, setCanResend] = useState(true);
  const [attempt, setAttempt] = useState(0);

  const timer = useRef<ReturnType<typeof setTimeout>>();

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<Group.JoinForm>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const checkThatUserCanReTrySignIn = async () => {
    const confirmAttemptDate = await getItem();

    if (confirmAttemptDate) {
      setTimeLeft(confirmAttemptDate);
    }

    const forbidden = moment(confirmAttemptDate).isAfter();

    if (forbidden) {
      setCanResend(false);
    }
  };

  const checkThatUserCanSendCode = useCallback(async () => {
    const confirmAttemptDate = await getItem();

    const updateAttemptDate = async () => {
      // FIXME: change ot to 1 hour
      await setItem(dateHandler.addMinutes(new Date(), 2).toISOString());
      setAttempt(0);
      setCanResend(false);
      showErrorAttemptToast();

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
      return false;
    }

    if (attempt > 2) {
      return await updateAttemptDate();
    }

    setAttempt(prev => prev + 1);

    return true;
  }, [attempt]);

  const onSubmit = handleSubmit(async data => {
    const canProceed = await checkThatUserCanSendCode();

    if (!canProceed) return;

    return onConnect(Number(data.passcode));
  });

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

  return {
    control,
    canResend,
    isDirty,
    onSubmit,
    isValid: !Object.keys(errors).length,
    timeLeft,
  };
};
