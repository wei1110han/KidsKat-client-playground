import {
  Container,
  Header,
  IconButton,
  PrimaryButton,
  Typography,
} from '@/components';
import { Linking, SafeAreaView, TouchableOpacity, View } from 'react-native';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import Icon from './assets/icon.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';
import { useMemo } from 'react';
import { format } from 'date-fns';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';

import { SUBSCRIPTION_POLICY_URL } from '@env';
import { Routes } from '@/navigation/helpers/Routes';

export const SubscriptionScreen = ({
  navigation,
}: ProfileScreenProps<Routes.SUBSCRIPTION>) => {
  const { user, subscription, onSubscribe } = useData();

  const endDate = useMemo(() => {
    if (!user?.family.subscription) return 'Unknown';

    return format(
      new Date(user.family.subscription?.endOfTrial),
      'LLLL do yyyy',
    );
  }, [user]);

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Subscription
        </Header>
      </Container>

      <View style={styles.content}>
        <Icon style={styles.icon} />

        <View style={styles.subscription}>
          <Typography type="caption" color="tertiary">
            Free trial ends{' '}
            <Typography type="caption" color="secondary">
              {endDate}
            </Typography>
          </Typography>
          <Typography type="bodySemiBold">
            {subscription.price} / year
          </Typography>
          <Typography type="caption" color="tertiary">
            Continue with Unlimited for{' '}
            <Typography type="caption" color="secondary">
              {subscription.price}/year
            </Typography>
            ,{'\n'}
            or stay on Basic for free.
          </Typography>
        </View>
      </View>

      <Container gap="small">
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => Linking.openURL(SUBSCRIPTION_POLICY_URL)}
          style={styles.select}>
          <Typography type="button" color="tertiary">
            Subscription Policy
          </Typography>
        </TouchableOpacity>
      </Container>

      <Container gap="small" style={styles.footer}>
        <PrimaryButton onPress={onSubscribe}>Subscribe</PrimaryButton>
      </Container>
    </SafeAreaView>
  );
};
