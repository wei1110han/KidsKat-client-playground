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
  type: 'OPEN_HOUSE',
  location: 'My place or nearby',
  id: 0,
  note: '',
  oldEndDate: '',
  oldStartDate: '',
  status: 'CREATED',
  viewed: true,
  hostKids: [{ avatar: 3, type: 'KID', birthYear: 1, id: 0, name: 'Vivi' }],
};

export const Slide6 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext} buttonTitle="Home page">
      <View style={styles.title}>
        <Typography style={styles.titleText} type="subTitle">
          Vivi’s
        </Typography>
        <EventTypePlate withoutStaticSizes type="OPEN_HOUSE" />
        <Typography style={styles.titleText} type="subTitle">
          example
        </Typography>
      </View>
      <View style={styles.chat}>
        <HostMessage avatar={3}>
          No school today, just chilling at my house.
        </HostMessage>
        <GuestMessage>
          Sending an “
          <Typography
            type="footnoteBold"
            style={{ color: EVENT_COLORS.OPEN_HOUSE }}>
            Open house
          </Typography>
          ”, so my friends can come by for a casual playdate, nothing too
          formal.
        </GuestMessage>
      </View>
      <View style={styles.eventCard}>
        <ArrowIcon />

        <EventCard staticDate="10-11 am" event={EVENT} />
      </View>
    </Layout>
  );
};
