import { inviteActions } from '@/bus/invite';
import { Notification } from '@/bus/notification';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch } from '@/hooks';

interface Args {
  notification: Notification.Item;
}

export const useData = ({ notification }: Args) => {
  const dispatch = useAppDispatch();

  const onAccept = useActionMiddleware(async () => {
    const response = await dispatch(
      inviteActions.acceptItemAsync({
        id: notification.friendship.id,
        friendFamilyId: notification.senderFamily.id,
      }),
    ).unwrap();
    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
  });

  const onDecline = useActionMiddleware(async () => {
    const response = await dispatch(
      inviteActions.declineItemAsync({
        id: notification.friendship.id,
        friendFamilyId: notification.senderFamily.id,
      }),
    ).unwrap();
    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
  });

  return { onDecline, onAccept };
};
