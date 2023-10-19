import { Tag, tagActions, tagSelectors } from '@/bus/tag';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

interface Args {
  onClose: () => void;
  id: number | null;
}

export const useUpdate = ({ onClose, id }: Args) => {
  const dispatch = useAppDispatch();

  const detail = useSelector(tagSelectors.getDetail);

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(tagActions.fetchDetailAsync({ id }));
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const onUpdate = async ({ kids, ...rest }: Tag.Form) => {
    if (id) {
      const response = await dispatch(
        tagActions.updateItemAsync({
          id,
          data: {
            ...rest,
            kids: kids.map(({ id }) => id),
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
    }
  };

  const defaultValues = useMemo(
    () => detail && { title: detail.title, kids: detail.kids },
    [detail],
  );

  return { onUpdate, defaultValues };
};
