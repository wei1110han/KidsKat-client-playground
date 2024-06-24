import { Typography } from '@/components';

import { styles } from './styles';

import { Props } from '../interfaces';
import { View } from 'react-native';

import LeftIcon from './assets/left.svg';
import RightIcon from './assets/right.svg';
import { EventTypePlate } from '../components';
import { Layout } from '../layout';

export const Slide3 = ({ onPressNext }: Props) => {
  return (
    <Layout onPressNext={onPressNext}>
      <Typography type="titleRegular">
        A <Typography type="titleBold">formal</Typography> invite ?
      </Typography>
      <View style={[styles.typeWrapper, styles.inviteWrapper]}>
        <LeftIcon />
        <EventTypePlate type="INVITE" />
      </View>

      <Typography type="titleRegular">
        Or nah, it’s <Typography type="titleBold">casual</Typography>
      </Typography>

      <View style={styles.footer}>
        <View style={styles.typeWrapper}>
          <LeftIcon />
          <EventTypePlate type="HEADING_TO" />
        </View>
        <View style={styles.typeWrapper}>
          <RightIcon />
          <EventTypePlate type="OPEN_HOUSE" />
        </View>
      </View>
    </Layout>
  );
};
