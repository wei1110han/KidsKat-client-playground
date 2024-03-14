import { useCallback, useEffect, useRef } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { friendActions } from '@/bus/friend';
import { useSelector } from 'react-redux';
import { authSelectors } from '@/bus/auth';
import { tagActions } from '@/bus/tag';

export const useRefresh = () => {
  const dispatch = useAppDispatch();
  const token = useSelector(authSelectors.getToken);
  const tokenRef = useRef(token);

  tokenRef.current = token;

  const refreshFriends = useCallback((ref: NodeJS.Timeout) => {
    if (!tokenRef.current) {
      return clearInterval(ref);
    }

    dispatch(friendActions.fetchItemsAsync({ withoutLoader: true }));
    dispatch(tagActions.fetchItemsAsync({ withoutLoader: true }));
  }, []);

  useEffect(() => {
    const ref = setInterval(() => {
      refreshFriends(ref);
    }, 2000);

    return () => {
      clearInterval(ref);
    };
  }, [refreshFriends]);
};
