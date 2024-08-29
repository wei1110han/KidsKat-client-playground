import { Notification } from '@/bus/notification';
import { useMemo } from 'react';
import {
  CanceledEvent,
  CreatedEvent,
  NewIncomingRequest,
  NoteUpdating,
  RepliedEvent,
  RequestAccepted,
  RequestNotAccepted,
  UpdatedEvent,
} from './components';

interface Props {
  notification: Notification.Item;

  onPressOnEvent: () => void;
  onRemove: () => void;
}

export const NotificationCard = ({
  notification,
  onPressOnEvent,
  onRemove,
}: Props) => {
  const props = useMemo(() => ({ notification, onRemove }), [notification]);

  return useMemo(() => {
    switch (notification.type) {
      case 'FRIENDSHIP_REQUEST_ACCEPTED':
        return <RequestAccepted {...props} />;
      case 'FRIENDSHIP_REQUEST_REJECTED':
        return <RequestNotAccepted {...props} />;
      case 'FRIENDSHIP_REQUEST_RECEIVED':
        return <NewIncomingRequest {...props} />;
      case 'EVENT_NOTE_UPDATED':
        return <NoteUpdating {...props} onPress={onPressOnEvent} />;
      case 'NEW_EVENT_CREATED':
        return <CreatedEvent {...props} onPress={onPressOnEvent} />;
      case 'INVITATION_REPLIED':
        return <RepliedEvent {...props} onPress={onPressOnEvent} />;
      case 'EVENT_UPDATED':
        return <UpdatedEvent {...props} onPress={onPressOnEvent} />;
      case 'EVENT_CANCELED':
        return <CanceledEvent {...props} />;
      default:
        return <></>;
    }
  }, [props]);
};
