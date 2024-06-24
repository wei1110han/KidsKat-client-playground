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
  type: 'INVITE',
  location: 'Jumping fun',
  id: 0,
  note: '',
  oldEndDate: '',
  oldStartDate: '',
  status: 'CREATED',
  viewed: true,
  hostKids: [{ avatar: 6, type: 'KID', birthYear: 1, id: 0, name: 'Max' }],
};

export const Slide4 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <View style={styles.title}>
        <Typography style={styles.titleText} type="subTitle">
          Max’s
        </Typography>
        <EventTypePlate withoutStaticSizes type="INVITE" />
        <Typography style={styles.titleText} type="subTitle">
          example
        </Typography>
      </View>
      <View style={styles.chat}>
        <HostMessage avatar={6}>I’m having a birthday party, YAY!</HostMessage>
        <GuestMessage>
          I’m sending an “
          <Typography
            type="footnoteBold"
            style={{ color: EVENT_COLORS.INVITE }}>
            Invite
          </Typography>
          ” to my friends.
        </GuestMessage>
      </View>
      <View style={styles.eventCard}>
        <ArrowIcon />

        <EventCard staticDate="2-4pm, 6/22" event={EVENT} />
      </View>
    </Layout>
  );
};
