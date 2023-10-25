import { View } from 'react-native';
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

interface Props {
  notification: Notification.Item;
  onPress: () => void;

  onRemove: () => void;
}

const currentDate = new Date();

const nextDate = new Date();
nextDate.setHours(nextDate.getHours() + 1);

export const RepliedEvent = ({ notification, onPress, onRemove }: Props) => {
  const range = useMemo(() => {
    return `${format(new Date(currentDate), 'hh:mm aaa')} - ${format(
      new Date(nextDate),
      'hh:mm aaa',
    )}`;
  }, []);

  return (
    <Layout onPress={onPress}>
      <View style={styles.wrapper}>
        <Typography style={{ color: EVENT_COLORS.OPEN_HOUSE }} type="headline">
          Jessie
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
