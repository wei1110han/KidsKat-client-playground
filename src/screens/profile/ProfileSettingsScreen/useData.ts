import { authActions } from '@/bus/auth';
import { subscriptionSelectors } from '@/bus/subscription';
import { useAppDispatch } from '@/store';
import { useSelector } from 'react-redux';

export const useData = () => {
  const isBought = useSelector(subscriptionSelectors.getIsBought);

  const dispatch = useAppDispatch();

  const onLogout = () => {
    dispatch(authActions.signOutAsync());
  };

  return { onLogout, isBought };
};
