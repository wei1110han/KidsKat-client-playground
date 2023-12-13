import { inviteActions } from '@/bus/invite';
import { Notification } from '@/bus/notification';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';

interface Args {
  notification: Notification.Item;
  onRemove: () => void;
}

export const useData = ({ notification, onRemove }: Args) => {
  const dispatch = useAppDispatch();

  const onAccept = async () => {
    const response = await dispatch(
      inviteActions.acceptItemAsync({
        id: notification.friendship.id,
        friendFamilyId: notification.family.id,
      }),
    ).unwrap();
    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
    onRemove();
  };

  const onDecline = async () => {
    const response = await dispatch(
      inviteActions.declineItemAsync({
        id: notification.friendship.id,
        friendFamilyId: notification.family.id,
      }),
    ).unwrap();
    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
    onRemove();
  };

  return { onDecline, onAccept };
};
