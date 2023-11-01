import { Tag, tagActions } from '@/bus/tag';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';

export const useCreate = (onClose: () => void) => {
  const dispatch = useAppDispatch();

  const onCreate = async ({ kids, ...rest }: Tag.Form) => {
    const response = await dispatch(
      tagActions.createItemAsync({
        ...rest,
        kids: kids.map(({ id }) => id),
      }),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'top',
      });
    }

    onClose();
  };

  return { onCreate };
};
