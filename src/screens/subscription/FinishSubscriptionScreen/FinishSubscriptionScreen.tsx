import {
  Container,
  Header,
  IconButton,
  PrimaryButton,
  Typography,
} from '@/components';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import Icon from './assets/icon.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';

import { Routes } from '@/navigation/helpers/Routes';
import { useSubscription } from '@/hooks';

const COLORS = {
  BASIC: 'blue',
  FULL: 'pink',
};

const TITLES = {
  BASIC: 'Basic',
  FULL: 'Unlimited',
};

export const FinishSubscriptionScreen = ({
  navigation,
}: ProfileScreenProps<Routes.FINISH_SUBSCRIPTION>) => {
  const { isSubscribed, subscription, endDateFormatted, isSubscriptionKeeper } =
    useSubscription();

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton
              onPress={() => navigation.navigate(Routes.PROFILE_SETTINGS)}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Subscription
        </Header>
      </Container>
      <Container style={styles.content}>
        <Icon style={styles.icon} />
        <View>
          <Typography
            color={
              COLORS[
                isSubscribed ? 'FULL' : 'BASIC'
              ] as keyof typeof palette.text
            }
            type="largeText">
            {TITLES[isSubscribed ? 'FULL' : 'BASIC']}
          </Typography>
          <Typography style={styles.textCenter} type="smallerLightCaption">
            {isSubscribed ? `${subscription.price} / year` : 'free'}
          </Typography>
        </View>

        {isSubscribed && (
          <Typography
            style={styles.endDate}
            color="tertiary"
            type="footnoteMedium">
            Next renew on{' '}
            <Typography
              style={styles.underscore}
              color="tertiary"
              type="footnoteMedium">
              {endDateFormatted}
            </Typography>
          </Typography>
        )}
      </Container>
      <Container gap="small" style={styles.footer}>
        {!isSubscriptionKeeper && (
          <Typography
            style={styles.textCenter}
            color="disabled"
            type="footnoteMedium"
            numberOfLines={2}>
            *Only subscription holder can manage the plan
          </Typography>
        )}
        <PrimaryButton
          disabled={!isSubscriptionKeeper}
          onPress={() =>
            navigation.navigate(Routes.SUBSCRIPTION_CONTROL, {
              isManaging: true,
            })
          }>
          Manage subscription
        </PrimaryButton>
      </Container>
    </SafeAreaView>
  );
};
