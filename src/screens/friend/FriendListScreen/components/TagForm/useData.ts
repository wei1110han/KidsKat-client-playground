import { Tag, tagActions } from '@/bus/tag';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useCreate } from './useCreate';
import { useUpdate } from './useUpdate';
import { useActionMiddleware, useAppDispatch } from '@/hooks';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';

const DEFAULT_VALUES: Tag.Form = {
  title: '',
  kids: [],
};

interface Args {
  id: number | null;
  visible: boolean;
  onClose: () => void;
}

export const useData = ({ id, onClose, visible }: Args) => {
  const dispatch = useAppDispatch();

  const { onCreate } = useCreate(onClose);
  const { onUpdate, defaultValues } = useUpdate({ id, onClose });

  const isLoading = useSelector(
    uiSelectors.getLoadings(['tag_actions', 'tag']),
  );

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
    reset,
  } = useForm<Tag.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  useEffect(() => {
    if (visible) {
      reset(id ? defaultValues || DEFAULT_VALUES : DEFAULT_VALUES);
    }
  }, [visible, defaultValues, id]);

  const onRemove = useActionMiddleware(async () => {
    if (id) {
      const response = await dispatch(
        tagActions.removeItemAsync({ id }),
      ).unwrap();

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          type: 'error',
          position: 'top',
        });
      }

      onClose();
      return showToast({
        title: 'Tag deleted',
        type: 'info',
        position: 'bottom',
      });
    }
  });

  return {
    control,
    onSubmit: handleSubmit(useActionMiddleware(id ? onUpdate : onCreate)),

    onRemove,
    isDirty,
    isValid,
    isLoading,
  };
};
