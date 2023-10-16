import { Tag, tagActions } from '@/bus/tag';
import { useAppDispatch } from '@/store';

interface Args {
  onClose: () => void;
  tag: Tag.Item | null;
}

export const useUpdate = ({ onClose, tag }: Args) => {
  const dispatch = useAppDispatch();

  const onUpdate = (data: Tag.Form) => {
    if (tag) {
      dispatch(tagActions.updateItem({ id: tag.id, data }));
    }
  };

  return { onUpdate };
};
