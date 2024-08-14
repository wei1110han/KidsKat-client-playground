import { useCallback, useEffect, useRef } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { isApiError } from '@/guards';
import { useIsFocused } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { authActions, authSelectors } from '@/bus/auth';

type ParamsWithLoadingController<Params> = Params & {
  withoutLoading?: boolean;
};
interface Args<Params> {
  fetcher: (payload: ParamsWithLoadingController<Params>) => any;
  params: Params;
  prefetch?: () => void;
  isSkipQueryChecker?: () => boolean;
  isStopFetch?: () => boolean;
  shouldBeLogged?: boolean;
}

const MOCK_CALLBACK = () => false;

export const useQueryRefresh = <Params>({
  fetcher,
  params,
  prefetch,
  isSkipQueryChecker = () => false,
  shouldBeLogged = true,
}: Args<Params>) => {
  const dispatch = useAppDispatch();

  const logged = useSelector(authSelectors.getToken);

  const loggedRef = useRef(logged);
  loggedRef.current = logged;

  const timerRef = useRef<NodeJS.Timeout>();
  const isFocused = useIsFocused();

  const isSkipQueryCheckerRef = useRef(isSkipQueryChecker);
  isSkipQueryCheckerRef.current = isSkipQueryChecker;

  const bootstrap = useCallback(() => {
    if (isSkipQueryCheckerRef.current()) return;

    prefetch?.();
    dispatch(fetcher({ ...params, withoutLoading: false }));
  }, [params]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  useEffect(() => {
    const query = () =>
      setTimeout(async () => {
        if (isSkipQueryCheckerRef.current()) {
          timerRef.current = query();
          return;
        }

        const response = await dispatch(
          fetcher({ ...params, withoutLoading: true }),
        ).unwrap();

        if (
          !isApiError(response) && shouldBeLogged ? loggedRef.current : true
        ) {
          timerRef.current = query();
        }
      }, 5000);

    if (isFocused && shouldBeLogged ? loggedRef.current : true) {
      timerRef.current = query();
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = undefined;
      }
    };
  }, [params, isFocused]);

  useEffect(() => {
    if (shouldBeLogged ? !loggedRef.current : false && timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
  }, [logged]);
};
