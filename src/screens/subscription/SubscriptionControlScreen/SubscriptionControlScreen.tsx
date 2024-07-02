import {
  Container,
  Header,
  IconButton,
  PrimaryButton,
  SubscriptionPlan,
  Typography,
} from '@/components';
import { Linking, SafeAreaView, TouchableOpacity } from 'react-native';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';
import { useMemo } from 'react';
import { format } from 'date-fns';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';

import { SUBSCRIPTION_POLICY_URL } from '@env';
import { Routes } from '@/navigation/helpers/Routes';
import moment from 'moment-timezone';

export const SubscriptionControlScreen = ({
  navigation,
  route,
}: ProfileScreenProps<Routes.SUBSCRIPTION_CONTROL>) => {
  const { user, subscription, onSubscribe } = useData();

  const endDate = useMemo(() => {
    if (!user?.family.subscription) return 'Unknown';

    return format(
      new Date(user.family.subscription?.endOfTrial),
      'LLLL do yyyy',
    );
  }, [user]);

  const isTrial = useMemo(
    () =>
      !!user?.family.subscription?.endOfTrial &&
      moment(user?.family.subscription?.endOfTrial).isAfter(moment()),
    [user],
  );

  const isSubscribed = true;

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          {route.params.isManaging ? 'Manage subscription' : 'Subscription'}
        </Header>
      </Container>

      <SubscriptionPlan
        isActive={isSubscribed}
        isTrial={isTrial}
        isDefaultScreen={!route.params?.isManaging}
        price={`${subscription?.price || '0'} / year`}
        type="FULL"
        onPress={() => navigation.navigate(Routes.FINISH_SUBSCRIPTION)}
        endDate={endDate}
      />

      <SubscriptionPlan
        isActive={!isSubscribed}
        isTrial={isTrial}
        isDefaultScreen={!route.params?.isManaging}
        price="free"
        type="BASE"
        onPress={() => {}}
      />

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
    </SafeAreaView>
  );
};
