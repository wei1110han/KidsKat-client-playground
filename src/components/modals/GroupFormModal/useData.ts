import { useCallback, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validate';
import { useCreate } from './useCreate';
import { useActionMiddleware, useAppDispatch, useModalState } from '@/hooks';
import { useUpdate } from './useUpdate';
import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { Group, groupActions, groupSelectors } from '@/bus/group';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { CLOSE_MODAL_TIMEOUT } from '@/constants';

interface Args {
  visible: boolean;
  onClose: () => void;
  id?: number | null;
  onFocus?: (code: number | null) => void;
  onPreselect?: (code: number | null) => void;
}

export const useData = ({
  id,
  visible,
  onClose,
  onFocus = (_: number | null) => {},
  onPreselect = (_: number | null) => {},
}: Args) => {
  const dispatch = useAppDispatch();
  const removalFamilyAction = useRef<(() => void) | null>();

  const detail = useSelector(groupSelectors.getDetail);
  const [groupFamilies, setGroupFamilies] = useState(
    detail?.participatedFamilies || [],
  );

  const [isOpenedSuccess, setIsOpenedSuccess] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });
  const [successData, setSuccessData] = useState<Group.Item | null>(null);

  const handleSuccess = useCallback(
    (group: Group.Item) => {
      setIsOpenedSuccess(true);
      setSuccessData(group);
    },
    [setIsOpenedSuccess],
  );

  const handleFocusOnCreate = useCallback(() => {
    onPreselect(successData?.code || null);
  }, [successData?.code]);

  const handleFocusOnUpdate = useCallback(() => {
    onFocus(detail?.code || null);
  }, [detail?.code]);

  const handleClose = useCallback(() => {
    setIsOpenedSuccess(false);
    handleFocusOnCreate();
    setTimeout(onClose, 300);
  }, [onClose, handleFocusOnCreate, setIsOpenedSuccess]);

  const { onCreate } = useCreate({ openSuccess: handleSuccess });
  const { onUpdate, defaultValues } = useUpdate({
    id,
    onClose,
    onFocus: handleFocusOnUpdate,
  });

  const handleRemoveFamily = (
    value: number[] | undefined,
    familyId: number,
    onChange: (...event: any[]) => void,
  ) => {
    if (!value?.includes(familyId)) {
      onChange([...(value || []), familyId]);
      setGroupFamilies((prevFamilies) =>
        prevFamilies.filter((family) => family.id !== familyId),
      );
    }
  };

  const onConfirmRemoveFamily = () => {
    removalFamilyAction.current?.();
    removalFamilyAction.current = null;
  };

  const DEFAULT_VALUES: Group.Form = {
    name: '',
    passcode: 0,
    deletedFamiliesIds: [],
  };

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<Group.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
    context: { isEdit: !!id },
  });

  const isLoading = useSelector(
    uiSelectors.getLoadings(['group_actions', 'group']),
  );

  const setDefault = () => {
    reset(id ? defaultValues || DEFAULT_VALUES : DEFAULT_VALUES);
  };

  const onRemove = useActionMiddleware(async () => {
    if (id) {
      try {
        const response = await dispatch(
          groupActions.removeItemAsync({ id }),
        ).unwrap();

        if (isApiError(response)) {
          return showToast({
            title: response.error.message,
            type: 'error',
            position: 'top',
          });
        }

        onClose();

        setTimeout(() => {
          onFocus(null);

          setTimeout(() => {
            showToast({
              title: 'Group deleted.',
              type: 'info',
              props: {
                icon: 'funny_face',
              },
            });
          }, CLOSE_MODAL_TIMEOUT);
        }, CLOSE_MODAL_TIMEOUT);
      } catch (e) {
        showToast({
          title: 'Something went wrong. Please try again.',
          type: 'error',
        });
      }
    }
  });

  useEffect(() => {
    setGroupFamilies(detail?.participatedFamilies || []);
  }, [detail]);

  useEffect(() => {
    if (visible) {
      setDefault();
    }
  }, [visible, defaultValues, id]);

  return {
    control,
    isValid: !Object.keys(errors).length,
    isDirty,
    isLoading,
    onRemove,
    successData,
    groupFamilies,
    isOpenedSuccess,
    removalFamilyAction,
    handleClose,
    handleRemoveFamily,
    onConfirmRemoveFamily,
    onSubmit: handleSubmit(useActionMiddleware(id ? onUpdate : onCreate)),
  };
};
