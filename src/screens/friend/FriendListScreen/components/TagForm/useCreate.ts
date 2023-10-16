import { Tag, tagActions } from '@/bus/tag';
import { useAppDispatch } from '@/store';

export const useCreate = (onClose: () => void) => {
  const dispatch = useAppDispatch();

  const onCreate = (data: Tag.Form) => {
    dispatch(tagActions.createItemAsync(data));
  };

  return { onCreate };
};
