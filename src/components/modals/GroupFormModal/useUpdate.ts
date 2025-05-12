import { Group, groupActions, groupSelectors } from '@/bus/group';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

interface Args {
  onClose: () => void;
  onFocus: () => void;
  id?: number | null;
}

export const useUpdate = ({ onClose, onFocus, id }: Args) => {
  const dispatch = useAppDispatch();

  const detail = useSelector(groupSelectors.getDetail);

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(groupActions.clearDetail());
      dispatch(groupActions.fetchDetailAsync({ id }));
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const onUpdate = async ({
    deletedFamiliesIds,
    passcode,
    name,
  }: Group.Form) => {
    if (id) {
      const response = await dispatch(
        groupActions.updateItemAsync({
          id,
          data: {
            name,
            passcode: Number(passcode),
            deletedFamiliesIds: deletedFamiliesIds || [],
          },
        }),
      );

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          type: 'error',
          position: 'top',
        });
      }

      onClose();

      showToast({
        title: 'Group updated.',
        type: 'info',
        props: {
          icon: 'funny_face',
        },
      });

      onFocus();
    }
  };

  const defaultValues = useMemo(
    () =>
      detail && {
        name: detail.name,
        passcode: detail.passcode,
        deletedFamiliesIds: [],
      },
    [detail],
  );

  return { onUpdate, defaultValues };
};
