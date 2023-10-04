import { authActions } from '@/bus/auth';
import { useAppDispatch } from '@/store';

export const useData = () => {
  const dispatch = useAppDispatch();

  const onLogout = () => {
    dispatch(authActions.signOutAsync());
  };

  return { onLogout };
};
