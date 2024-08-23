import {
  ActionSheetLayout,
  ColouredBackgroundButton,
  Container,
  Typography,
} from '@/components';

import ExcitedFave from '@/assets/icons/toast/excited-face.svg';
import { useSubscription } from '@/hooks';
import { TouchableOpacity } from 'react-native';
import { Linking } from 'react-native';
import { SUBSCRIPTION_POLICY_URL } from '@env';
import { styles } from './styles';
import { View } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;

  onSuccess: () => void;
}

export const ConfirmBuyingSubscriptionModal = ({
  onSuccess,
  ...rest
}: Props) => {
  const { onSubscribe } = useSubscription();

  const _onSubscribe = async () => {
    const response = await onSubscribe();

    console.log(response);

    setTimeout(() => {
      if (response) {
        rest.onClose();
        onSuccess();
      }
    }, 100);
  };

  return (
    <ActionSheetLayout {...rest} title="Continue with Unlimited?">
      <Container style={styles.wrapper}>
        <ExcitedFave style={styles.icon} />

        <Typography color="secondary" type="footnote">
          We’re glad you find KidsKat helpful! You still have plenty of days
          left in your free trial, so you can come back later to subscribe.
          We’ll also remind you before it ends.
        </Typography>

        <View style={styles.footer}>
          <ColouredBackgroundButton color="pink" onPress={_onSubscribe}>
            Subscribe to Unlimited now
          </ColouredBackgroundButton>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => Linking.openURL(SUBSCRIPTION_POLICY_URL)}
            style={styles.select}>
            <Typography type="button" color="tertiary">
              Subscription Policy
            </Typography>
          </TouchableOpacity>
        </View>
      </Container>
    </ActionSheetLayout>
  );
};
