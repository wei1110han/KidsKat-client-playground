import { Tag, tagActions } from '@/bus/tag';
import { useAppDispatch } from '@/store';

export const useCreate = (onClose: () => void) => {
  const dispatch = useAppDispatch();

  const onCreate = ({ kids, ...rest }: Tag.Form) => {
    dispatch(
      tagActions.createItemAsync({
        ...rest,
        kids: kids.map(({ id }) => id),
      }),
    );
  };

  return { onCreate };
};
