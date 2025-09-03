import { Text, View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';

import CloseIcon from '@/assets/icons/close.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { EVENT_COLORS, Event } from '@/bus/event';
import { useMemo } from 'react';
import { EventDate } from '../components';

interface Props {
  notification: Notification.Item;
  isGuestNote?: boolean;
  onPress: () => void;

  onRemove: () => void;
}

export const NoteUpdating = ({
  notification,
  isGuestNote = false,
  onPress,
  onRemove,
}: Props) => {
  const name = useMemo(() => {
    if (!notification.event) return;

    if (isGuestNote) return notification.senderFamily.nickname;

    return (
      <>
        {notification.event.hostKids?.[0]?.name}
        {notification.event.hostKids?.length > 1 ? <Text>...</Text> : ''}
      </>
    );
  }, [notification]);

  const note = useMemo(() => {
    if (notification?.event?.note && !isGuestNote) {
      return notification.event.note;
    }
    return null;
  }, [notification?.event?.note, isGuestNote]);

  return (
    <Layout onPress={onPress}>
      <View style={styles.wrapper}>
        <Typography
          numberOfLines={1}
          style={[
            styles.title,
            { color: EVENT_COLORS[notification.event?.type as Event.Types] },
          ]}
          type="headline">
          {name}
        </Typography>

        <Typography
          style={styles.subTitle}
          type="smallCaption"
          color="tertiary">
          {isGuestNote ? 'sent a guest note' : 'sent a host note'}
        </Typography>

        <IconButton onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>

      <EventDate
        startDate={notification.event?.startDate}
        endDate={notification.event?.endDate}
      />

      {note && (
        <Typography style={styles.note} type="bodySmall">
          {note}
        </Typography>
      )}
    </Layout>
  );
};
