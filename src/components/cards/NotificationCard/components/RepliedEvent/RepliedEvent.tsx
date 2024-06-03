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
import { getTimeRange } from '@/helpers';
import { dateHandler } from '@/lib';

interface Props {
  notification: Notification.Item;
  onRemove: () => void;
  onPress: (id: number) => void;
}

export const RepliedEvent = ({ notification, onRemove, onPress }: Props) => {
  const range = useMemo(() => {
    if (!notification.event) return '';

    return getTimeRange(
      notification.event.startDate,
      notification.event.endDate,
    );
  }, [notification]);

  const name = useMemo(() => {
    if (!notification.event) return;

    const guestKids = notification.event.guestKids?.filter(
      ({ familyId }) => familyId === notification.senderFamily.id,
    );

    return (
      <>
        {guestKids?.[0]?.name}
        {(guestKids?.length || 0) > 1 ? <Text>...</Text> : ''}
      </>
    );
  }, [notification]);

  return (
    <Layout onPress={() => onPress(notification.event?.id || 0)}>
      <View style={styles.wrapper}>
        <Typography
          style={{
            color: EVENT_COLORS[notification.event?.type as Event.Types],
          }}
          type="headline">
          {name}
        </Typography>
        <Typography
          style={styles.subTitle}
          type="smallCaption"
          color="tertiary">
          replied to your event
        </Typography>

        <IconButton onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>
      <View style={styles.footer}>
        <Typography color="tertiary" type="footnote">
          {dateHandler.format(notification.event?.startDate as string, 'MM/DD')}
        </Typography>
        <Typography type="subHeadlineSemiBold">{range}</Typography>
      </View>
    </Layout>
  );
};
