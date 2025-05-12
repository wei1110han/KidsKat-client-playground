import { Group, groupActions } from '@/bus/group';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';

interface Args {
  openSuccess: (group: Group.Item) => void;
}

export const useCreate = ({ openSuccess }: Args) => {
  const dispatch = useAppDispatch();

  const onCreate = async ({ name }: Group.Form) => {
    const response = await dispatch(
      groupActions.createItemAsync({ name }),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'top',
        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });
    }

    openSuccess(response);
  };

  return { onCreate };
};
