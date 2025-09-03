import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { AsyncThunk } from '@reduxjs/toolkit';

export const useApiHandler = () => {
  const dispatch = useAppDispatch();

  const runApiAction = async <Arg, Result>(
    action: AsyncThunk<Result, Arg, any>,
    payload: Arg,
    successMessage: string,
    icon?: 'dog' | 'calm_face' | 'excited_face' | 'funny_face',
  ): Promise<Result | void> => {
    const response = await dispatch(action(payload)).unwrap();

    if (isApiError(response)) {
      showToast({
        title: response.error.message,
        type: 'error',
        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });
      return undefined;
    }

    setTimeout(() => {
      showToast({
        title: successMessage,
        type: 'info',
        props: {
          icon: icon ?? 'funny_face',
        },
      });
    }, 300);

    return response;
  };

  return { runApiAction };
};
