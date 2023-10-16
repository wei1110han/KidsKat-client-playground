import { Tag } from '@/bus/tag';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

const DEFAULT_VALUES: Tag.Form = {
  name: '',
};

interface Args {
  tag: Tag.Item | null;
  visible: boolean;
  onClose: () => void;
}

export const useData = ({ tag, onClose, visible }: Args) => {
  const [isOpenedFriendsModal, setIsOpenedFriendsModal] = useState(false);

  const { control, handleSubmit } = useForm<Tag.Form>({
    defaultValues: DEFAULT_VALUES,
  });

  return {
    control,
    onSubmit: handleSubmit(() => {}),
    isOpenedFriendsModal,
    setIsOpenedFriendsModal,
  };
};
