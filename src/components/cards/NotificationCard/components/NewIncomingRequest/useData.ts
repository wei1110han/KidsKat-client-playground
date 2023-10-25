import { inviteActions } from '@/bus/invite';
import { Notification } from '@/bus/notification';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';
import { useAppDispatch } from '@/store';

interface Args {
  notification: Notification.Item;
  onRemove: () => void;
}

export const useData = ({ notification, onRemove }: Args) => {
  //   const dispatch = useAppDispatch();

  const onAccept = async () => {
    // if (true) {
    //   const response = await dispatch(
    //     inviteActions.acceptItemAsync({ id: 0, friendFamilyId: 0 }),
    //   ).unwrap();
    //   if (isApiError(response)) {
    //     return showToast({
    //       title: response.error.message,
    //       type: 'error',
    //       position: 'bottom',
    //     });
    //   }
    //   onRemove();
    // }
  };

  const onDecline = async () => {
    // if (false) {
    //   const response = await dispatch(
    //     inviteActions.declineItemAsync({ id: 0, friendFamilyId: 0 }),
    //   ).unwrap();
    //   if (isApiError(response)) {
    //     return showToast({
    //       title: response.error.message,
    //       type: 'error',
    //       position: 'bottom',
    //     });
    //   }
    //   onRemove();
    // }
  };

  return { onDecline, onAccept };
};
