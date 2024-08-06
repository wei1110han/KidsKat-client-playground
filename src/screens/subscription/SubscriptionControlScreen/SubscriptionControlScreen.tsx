import {
  Container,
  Header,
  IconButton,
  SubscriptionPlan,
  Typography,
} from '@/components';
import {
  Linking,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';
import { useMemo, useState } from 'react';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';

import { SUBSCRIPTION_POLICY_URL } from '@env';
import { Routes } from '@/navigation/helpers/Routes';

import { UnsubscribeModal } from './components';
import { View } from 'react-native';

export const SubscriptionControlScreen = ({
  navigation,
  route,
}: ProfileScreenProps<Routes.SUBSCRIPTION_CONTROL>) => {
  const [isOpenedUnsubscribeModal, setIsOpenedUnsubscribeModal] =
    useState(false);

  const {
    subscription,
    endDateFormatted,
    endTrialDateFormatted,
    isSubscribed,
    isTrial,
    onSubscribe,
  } = useData();

  const title = useMemo(() => {
    if (isTrial) {
      return 'free trial ends on';
    }
    if (isSubscribed) {
      return 'plan ends on';
    }

    return '';
  }, [isSubscribed, isTrial]);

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
      <ScrollView style={styles.options}>
        {(isSubscribed || isTrial) && (
          <Container>
            <Typography style={styles.textCenter} type="bodySemiBold">
              <Typography type="bodyBold" color="pink">
                Unlimited
              </Typography>{' '}
              {title}
              {'\n'}
              <Typography type="bodySemiBold" style={styles.underline}>
                {isTrial ? endTrialDateFormatted : endDateFormatted}
              </Typography>
            </Typography>
          </Container>
        )}

        <SubscriptionPlan
          isActive={isSubscribed}
          isTrial={isTrial}
          isDefaultScreen={!route.params?.isManaging}
          price={`${subscription?.price || '0'} / year`}
          type="FULL"
          onPress={onSubscribe}
          // onPress={() => navigation.navigate(Routes.FINISH_SUBSCRIPTION)}
          endDate={endDateFormatted}
        />

        <SubscriptionPlan
          isActive={!isSubscribed}
          isTrial={isTrial}
          isDefaultScreen={!route.params?.isManaging}
          price="free"
          type="BASE"
          onPress={() => setIsOpenedUnsubscribeModal(true)}
        />
      </ScrollView>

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

      <UnsubscribeModal
        endDate={new Date().toISOString()}
        visible={isOpenedUnsubscribeModal}
        onClose={() => setIsOpenedUnsubscribeModal(false)}
        onBack={() => {
          setIsOpenedUnsubscribeModal(false);
          navigation.goBack();
        }}
      />
    </SafeAreaView>
  );
};
