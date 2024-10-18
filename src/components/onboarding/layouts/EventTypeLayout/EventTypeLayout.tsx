import { View } from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components/base';
import { EventTypePlate, GuestMessage, HostMessage } from '../../components';
import { Event } from '@/bus/event';

import ArrowIcon from './assets/arrow.svg';
import { EventCard } from '@/components/cards';
import { ReactNode } from 'react';

interface Props {
  event: Event.Item;
  staticDate: string;

  name: string;

  hostMessage: string;
  guestMessage: ReactNode;
}

export const EventTypeLayout = ({
  event,
  staticDate,
  name,
  hostMessage,
  guestMessage,
}: Props) => {
  return (
    <>
      <View style={styles.title}>
        <Typography style={styles.titleText} type="subTitle">
          {name}’s
        </Typography>
        <EventTypePlate withoutStaticSizes type={event.type} />
        <Typography style={styles.titleText} type="subTitle">
          example
        </Typography>
      </View>
      <View style={styles.chat}>
        <HostMessage avatar={event.hostKids[0].avatar}>
          {hostMessage}
        </HostMessage>
        <GuestMessage avatar={event.hostKids[0].avatar}>
          {guestMessage}
        </GuestMessage>
      </View>
      <View style={styles.eventCard}>
        <ArrowIcon />

        <EventCard staticDate={staticDate} event={event} />
      </View>
    </>
  );
};
