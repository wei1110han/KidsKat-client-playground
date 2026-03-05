import { useCallback, useMemo } from 'react';
import { Notification } from '@/bus/notification';
import {
  CanceledEvent,
  JoinedGroup,
  NewIncomingRequest,
  NoteUpdating,
  RequestAccepted,
  RequestNotAccepted,
  UpdatedEvent,
  RepliedEvent,
  CreatedEvent,
} from './components';
import { useUpdateEventView } from '@/hooks';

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
  const { onViewEventItem } = useUpdateEventView();
  const props = useMemo(() => ({ notification, onRemove }), [notification]);

  const handleOnPress = useCallback(() => {
    onViewEventItem(props.notification?.event, onPressOnEvent);
  }, [onPressOnEvent, onViewEventItem, props.notification?.event]);

  return useMemo(() => {
    switch (notification.type) {
      case 'FRIENDSHIP_REQUEST_ACCEPTED':
        return <RequestAccepted {...props} />;
      case 'FRIENDSHIP_REQUEST_REJECTED':
        return <RequestNotAccepted {...props} />;
      case 'FRIENDSHIP_REQUEST_RECEIVED':
        return <NewIncomingRequest {...props} />;
      case 'EVENT_NOTE_UPDATED':
        return <NoteUpdating {...props} onPress={handleOnPress} />;
      case 'NEW_EVENT_CREATED':
        return <CreatedEvent {...props} onPress={handleOnPress} />;
      case 'INVITATION_REPLIED':
        return <RepliedEvent {...props} onPress={handleOnPress} />;
      case 'EVENT_UPDATED':
        return <UpdatedEvent {...props} onPress={handleOnPress} />;
      case 'EVENT_CANCELED':
        return <CanceledEvent {...props} onPress={handleOnPress} />;
      case 'GROUP_JOINED':
        return <JoinedGroup {...props} />;
      case 'GUEST_NOTE_CREATED':
      case 'GUEST_NOTE_UPDATED':
        return <NoteUpdating {...props} isGuestNote onPress={handleOnPress} />;
      default:
        return <></>;
    }
  }, [props, handleOnPress]);
};
