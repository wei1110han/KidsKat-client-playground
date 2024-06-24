import { Typography } from '@/components';

import { styles } from './styles';
import { View } from 'react-native';
import { Props } from '../interfaces';
import { EVENT_COLORS, EVENT_TITLES } from '@/bus/event';
import { Layout } from '../layout';
import { EventTypePlate } from '../components';

export const Slide2 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <Typography style={styles.title} type="titleRegular">
        3 types of invitations with different tones;-)
      </Typography>

      <View style={styles.types}>
        <EventTypePlate type="INVITE" />
        <EventTypePlate type="HEADING_TO" />
        <EventTypePlate type="OPEN_HOUSE" />
      </View>
    </Layout>
  );
};
