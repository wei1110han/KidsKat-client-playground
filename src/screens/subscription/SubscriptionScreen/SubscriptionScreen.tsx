import { Container, Header, IconButton, Typography } from '@/components';
import { SafeAreaView, View } from 'react-native';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import Icon from './assets/icon.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';

export const SubscriptionScreen = () => {
  const { family } = useData();

  console.log(family);

  return (
    <SafeAreaView>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Subscription
        </Header>
      </Container>

      <View>
        <Icon style={styles.icon} />

        <View style={styles.subscription}>
          <Typography type="bodySemiBold">$9.99 / year</Typography>
          <Typography type="caption" color="tertiary">
            You’re on a{' '}
            <Typography type="caption">6-month free trial</Typography> until
            November 28th
          </Typography>
        </View>
      </View>
    </SafeAreaView>
  );
};
