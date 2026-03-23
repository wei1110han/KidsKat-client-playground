import { Tag, tagActions, tagSelectors } from '@/bus/tag';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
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
    () => detail?.id === id ? { title: detail.title, kids: detail.kids } : null,
    [detail, id],
  );

  return { onUpdate, defaultValues };
};
