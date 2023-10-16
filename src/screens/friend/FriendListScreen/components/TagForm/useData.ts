import { Tag, tagActions } from '@/bus/tag';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useCreate } from './useCreate';
import { useUpdate } from './useUpdate';
import { useAppDispatch } from '@/store';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';

const DEFAULT_VALUES: Tag.Form = {
  name: '',
  kids: [],
};

interface Args {
  tag: Tag.Item | null;
  visible: boolean;
  onClose: () => void;
}

export const useData = ({ tag, onClose, visible }: Args) => {
  const dispatch = useAppDispatch();

  const { onCreate } = useCreate(onClose);
  const { onUpdate } = useUpdate({ tag, onClose });

  const [isOpenedFriendsModal, setIsOpenedFriendsModal] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<Tag.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onRemove = () => {
    if (tag) {
      dispatch(tagActions.removeItemAsync({ id: tag.id }));
    }
  };

  return {
    control,
    onSubmit: handleSubmit(tag ? onUpdate : onCreate),
    isOpenedFriendsModal,
    setIsOpenedFriendsModal,
    onRemove,
    isDirty,
    isValid,
  };
};
