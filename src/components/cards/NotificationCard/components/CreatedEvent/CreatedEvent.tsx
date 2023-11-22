import { Text, View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';

import CloseIcon from '@/assets/icons/close.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { EVENT_COLORS } from '@/bus/event';
import { useMemo } from 'react';
import { format } from 'date-fns';
import { Child } from '@/bus/child';
import { getTimeRange } from '@/helpers';

interface Props {
  notification: Notification.Item;
  onPress: () => void;
  onOpenFullChildrenList: (children: Child.Item[]) => void;

  onRemove: () => void;
}

export const CreatedEvent = ({
  notification,
  onPress,
  onRemove,
  onOpenFullChildrenList,
}: Props) => {
  const range = useMemo(() => {
    if (!notification.event) return '';

    return getTimeRange(
      notification.event.startDate,
      notification.event.endDate,
    );
  }, [notification]);

  const name = useMemo(() => {
    if (!notification.event) return;

    return (
      <>
        {notification.event.hostKids[0].name}
        {notification.event.hostKids.length > 1 ? (
          <Text
            onPress={() =>
              onOpenFullChildrenList(notification.event?.hostKids || [])
            }>
            ...
          </Text>
        ) : (
          ''
        )}
      </>
    );
  }, [notification]);

  return (
    <Layout onPress={onPress}>
      <View style={styles.wrapper}>
        <Typography
          numberOfLines={1}
          style={[styles.title, { color: EVENT_COLORS.INVITE }]}
          type="headline">
          {name}
        </Typography>

        <Typography
          style={styles.subTitle}
          type="smallCaption"
          color="tertiary">
          сreated an event
        </Typography>

        <IconButton onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>
      <View style={styles.footer}>
        <Typography color="tertiary" type="footnote">
          {!!notification.event?.startDate &&
            format(new Date(notification.event.startDate), 'MM/dd')}
        </Typography>
        <Typography type="subHeadlineSemiBold">{range}</Typography>
      </View>
    </Layout>
  );
};
