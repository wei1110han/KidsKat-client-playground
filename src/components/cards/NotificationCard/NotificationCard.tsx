import { Notification } from '@/bus/notification';
import { useMemo } from 'react';
import {
  CanceledEvent,
  CreatedEvent,
  NewIncomingRequest,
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

  const renderCard = useMemo(() => {
    switch (notification.type) {
      case 'REQUEST_ACCEPTED':
        return <RequestAccepted {...props} />;
      case 'REQUEST_NOT_ACCEPTED':
        return <RequestNotAccepted {...props} />;
      case 'NEW_INCOMING_REQUEST':
        return <NewIncomingRequest {...props} />;

      case 'CREATED_EVENT':
        return <CreatedEvent {...props} onPress={onPressOnEvent} />;
      case 'REPLIED_EVENT':
        return <RepliedEvent {...props} onPress={onPressOnEvent} />;
      case 'UPDATED_EVENT':
        return <UpdatedEvent {...props} onPress={onPressOnEvent} />;
      case 'CANCELED_EVENT':
        return <CanceledEvent {...props} onPress={onPressOnEvent} />;

      default:
        return <></>;
    }
  }, [props]);

  return renderCard;
};
