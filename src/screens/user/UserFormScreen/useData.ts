import { User } from '@/bus/user';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useState } from 'react';
import { useCreate } from './useCreate';

const DEFAULT_VALUES = {
  name: '',
  phone: {
    id: 1,
    number: '',
  },
};

interface Args {
  id: number;
}

export const useData = ({ id }: Args) => {
  const { onCreate } = useCreate();

  const [isOpenedConfirmModal, setIsOpenedConfirmModal] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<User.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  return {
    control,
    onSubmit: handleSubmit(id ? () => {} : onCreate),
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
    isDirty,
    isValid,
  };
};
