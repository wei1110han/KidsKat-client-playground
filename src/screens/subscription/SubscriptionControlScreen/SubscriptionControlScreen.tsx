import {
  Container,
  Header,
  IconButton,
  SubscriptionPlan,
  Typography,
} from '@/components';
import { Linking, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';
import { useMemo, useState } from 'react';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';

import Config from 'react-native-config';
import { Routes } from '@/navigation/helpers/Routes';

import { ConfirmBuyingSubscriptionModal, UnsubscribeModal } from './components';
import { useActionMiddleware } from '@/hooks';
import { OPACITY } from '@/constants';

type ModalTypes = 'unsubscribe' | 'confirm-buying' | '';

export const SubscriptionControlScreen = ({
  navigation,
  route,
}: ProfileScreenProps<Routes.SUBSCRIPTION_CONTROL>) => {
  const [modalType, setModalType] = useState<ModalTypes>('');

  const {
    subscription,
    endDateFormatted,
    endTrialDateFormatted,
    isSubscribed,
    isTrial,
    onSubscribe,
  } = useData();

  const title = useMemo(() => {
    if (isSubscribed) {
      return 'plan ends on';
    }
    if (isTrial) {
      return 'free trial ends on';
    }

    return '';
  }, [isSubscribed, isTrial]);

  const onOpenModal = useActionMiddleware((modalType: ModalTypes) => {
    setModalType(modalType);
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          {route.params?.isManaging ? 'Manage subscription' : 'Subscription'}
        </Header>
      </Container>
      <ScrollView style={styles.options}>
        {!route.params?.isManaging && (isSubscribed || isTrial) && (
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
          onPress={() => {
            if (isTrial) {
              return onOpenModal('confirm-buying');
            }
            onSubscribe();
          }}
          endDate={endDateFormatted}
        />

        <SubscriptionPlan
          isActive={isSubscribed}
          isTrial={isTrial}
          isDefaultScreen={!route.params?.isManaging}
          price="free"
          type="BASE"
          onPress={() => onOpenModal('unsubscribe')}
        />
      </ScrollView>

      <Container gap="small">
        <TouchableOpacity
          activeOpacity={OPACITY.ACTIVE}
          onPress={() => Linking.openURL(Config.SUBSCRIPTION_POLICY_URL)}
          style={styles.select}>
          <Typography type="button" color="tertiary">
            Subscription Policy
          </Typography>
        </TouchableOpacity>
      </Container>

      <UnsubscribeModal
        endDate={new Date().toISOString()}
        visible={modalType === 'unsubscribe'}
        onClose={() => setModalType('')}
        onBack={() => {
          setModalType('');
          navigation.goBack();
        }}
      />
      <ConfirmBuyingSubscriptionModal
        onClose={() => setModalType('')}
        visible={modalType === 'confirm-buying'}
        onSuccess={() => navigation.navigate(Routes.FINISH_SUBSCRIPTION)}
      />
    </SafeAreaView>
  );
};
