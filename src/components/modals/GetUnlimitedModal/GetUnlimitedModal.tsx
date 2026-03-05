import { SubscriptionPlan } from '@/components/subscription/SubscriptionPlan';
import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { Linking, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Config from 'react-native-config';
import { useSubscription } from '@/hooks';
import { OPACITY } from '@/constants';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const GetUnlimitedModal = ({ ...rest }: Props) => {
  const { onSubscribe, subscription } = useSubscription();

  const _onSubscribe = async () => {
    rest.onClose();
    await onSubscribe();
  };

  return (
    <ActionSheetLayout {...rest} title="Get Unlimited?">
      <Container gap="small">
        <Typography color="secondary" type="footnote">
          You have reached the limit of 1 event per month with your{' '}
          <Typography color="secondary" type="footnoteBold">
            Basic
          </Typography>{' '}
          plan. You can create another event next calendar month, or upgrade to{' '}
          <Typography color="secondary" type="footnoteBold">
            Unlimited
          </Typography>{' '}
          to unlock this feature immediately.
        </Typography>
      </Container>

      <SubscriptionPlan
        isActive={false}
        isDefaultScreen
        isTrial={false}
        price={`${subscription.price || '0'} / year`}
        type="FULL"
        onPress={_onSubscribe}
      />

      <Container style={styles.footer}>
        <TouchableOpacity
          activeOpacity={OPACITY.ACTIVE}
          onPress={() => Linking.openURL(Config.SUBSCRIPTION_POLICY_URL)}>
          <Typography type="button" color="tertiary">
            Subscription Policy
          </Typography>
        </TouchableOpacity>
      </Container>
    </ActionSheetLayout>
  );
};
