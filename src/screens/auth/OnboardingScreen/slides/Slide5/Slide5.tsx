import { Container, EventCard, Typography } from '@/components';

import { styles } from './styles';

import ArrowIcon from '../assets/arrow.svg';
import { Props } from '../interfaces';

import { Layout } from '../layout';
import { EventTypePlate, GuestMessage, HostMessage } from '../components';
import { EVENT_COLORS, Event } from '@/bus/event';
import { View } from 'react-native';

const EVENT: Event.Item = {
  capacity: 0,
  endDate: new Date().toISOString(),
  startDate: new Date().toISOString(),
  eventIcon: 2,
  hostFamily: 0,
  type: 'HEADING_TO',
  location: 'Town Gym',
  id: 0,
  note: '',
  oldEndDate: '',
  oldStartDate: '',
  status: 'CREATED',
  viewed: true,
  hostKids: [{ avatar: 0, type: 'KID', birthYear: 1, id: 0, name: 'Emilie' }],
};

export const Slide5 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <View style={styles.title}>
        <Typography style={styles.titleText} type="subTitle">
          Emilie’s
        </Typography>
        <EventTypePlate withoutStaticSizes type="HEADING_TO" />
        <Typography style={styles.titleText} type="subTitle">
          example
        </Typography>
      </View>
      <View style={styles.chat}>
        <HostMessage avatar={0}>
          I’m heading to the basketball court.
        </HostMessage>
        <GuestMessage>
          Sent a “
          <Typography
            type="footnoteBold"
            style={{ color: EVENT_COLORS.HEADING_TO }}>
            Heading to
          </Typography>
          ” to let my friends know I’ll be there. No need to coordinate, just
          come if they can.
        </GuestMessage>
      </View>
      <View style={styles.eventCard}>
        <ArrowIcon />

        <EventCard staticDate="10-11 am" event={EVENT} />
      </View>
    </Layout>
  );
};
