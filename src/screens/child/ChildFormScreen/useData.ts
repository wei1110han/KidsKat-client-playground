import { Child, childSelectors } from '@/bus/child';
import { useForm } from 'react-hook-form';
import { useCreate } from './useCreate';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { TYPES } from './constants';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';

interface Args {
  id?: number;
}

export const useData = ({ id }: Args) => {
  const { onCreate } = useCreate();

  const children = useSelector(childSelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('kid'));

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty, isValid },
  } = useForm<Child.Form>({
    defaultValues: {
      name: '',
      age: 0,
      type: TYPES[0],
      avatar: 0,
    },
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  return {
    control,
    onSubmit: handleSubmit(id ? () => {} : onCreate),
    isLoading,
    isDirty,
    isValid,
    children,
  };
};
