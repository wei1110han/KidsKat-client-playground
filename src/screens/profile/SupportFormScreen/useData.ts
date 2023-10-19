import { Support } from '@/bus/support';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { schema } from './validate';

const DEFAULT_VALUES: Support.Form = {
  email: '',
  reason: '',
};

export const useData = () => {
  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid, errors },
  } = useForm<Support.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = (data: Support.Form) => {};

  return {
    isValid,
    isDirty,
    onSubmit: handleSubmit(onSubmit),
    control,
  };
};
