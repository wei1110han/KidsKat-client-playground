import { Child, childSelectors } from '@/bus/child';
import { useForm } from 'react-hook-form';
import { useCreate } from './useCreate';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { TYPES } from './constants';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';
import { useUpdate } from './useUpdate';
import { useIsFocused } from '@react-navigation/native';
import { useEffect, useState } from 'react';

interface Args {
  id?: number;
}

const DEFAULT_VALUES = {
  name: '',
  birthYear: 0,
  type: TYPES[0],
  avatar: 0,
};
export const useData = ({ id }: Args) => {
  const [isOpenedConfirmModal, setIsOpenedConfirmModal] = useState(false);

  const { onCreate } = useCreate();
  const { onRemove, onUpdate, defaultValue } = useUpdate({ id });

  const children = useSelector(childSelectors.getItems);
  const isLoadingAction = useSelector(uiSelectors.getLoading('child_actions'));
  const isLoading = useSelector(uiSelectors.getLoading('child'));

  const isFocused = useIsFocused();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
    reset,
  } = useForm<Child.Form>({
    defaultValues: DEFAULT_VALUES,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (isFocused) {
      reset(id ? defaultValue || DEFAULT_VALUES : DEFAULT_VALUES);
    }
  }, [defaultValue, isFocused, id]);

  const onSubmit = async (data: Child.Form) => (id ? onUpdate : onCreate)(data);

  return {
    control,
    onSubmit: handleSubmit(onSubmit),
    isLoading: isLoading || isLoadingAction,
    isDirty,
    isValid,
    children,
    onRemove,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
  };
};
