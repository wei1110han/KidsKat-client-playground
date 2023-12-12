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
import { getTimeRange } from '@/helpers';
import { Child } from '@/bus/child';

interface Props {
  notification: Notification.Item;
  onOpenFullChildrenList: (children: Child.Item[]) => void;
  onRemove: () => void;
  onPress: (id: number) => void;
}

const currentDate = new Date();

const nextDate = new Date();
nextDate.setHours(nextDate.getHours() + 1);

export const RepliedEvent = ({
  notification,
  onRemove,
  onOpenFullChildrenList,
  onPress,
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
        {notification.event.guestKids?.[0].name}
        {(notification.event.guestKids?.length || 0) > 1 ? (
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
    <Layout onPress={() => onPress(notification.event?.id || 0)}>
      <View style={styles.wrapper}>
        <Typography style={{ color: EVENT_COLORS.OPEN_HOUSE }} type="headline">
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
          {format(new Date(currentDate), 'MM/dd')}
        </Typography>
        <Typography type="subHeadlineSemiBold">{range}</Typography>
      </View>
    </Layout>
  );
};
