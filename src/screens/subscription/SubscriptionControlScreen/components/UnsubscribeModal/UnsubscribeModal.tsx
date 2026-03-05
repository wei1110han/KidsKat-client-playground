import {
  ActionSheetLayout,
  Container,
  PrimaryButton,
  Typography,
} from '@/components';

import Icon from './assets/icon.svg';
import { useMemo } from 'react';
import moment from 'moment-timezone';
import { Linking, TouchableOpacity } from 'react-native';
import Config from 'react-native-config';
import { styles } from './styles';

import { deepLinkToSubscriptions } from 'react-native-iap';
import { SUBSCRIPTIONS } from '@/bus/subscription';
import { OPACITY } from '@/constants';

interface Props {
  visible: boolean;
  onClose: () => void;

  onBack: () => void;

  endDate: string;
}

export const UnsubscribeModal = ({ endDate, onBack, ...rest }: Props) => {
  const endDateFormatted = useMemo(
    () => moment(endDate).format('MMM DD, YYYY'),
    [endDate],
  );

  return (
    <ActionSheetLayout {...rest} title="Unsubscribe">
      <Container gap="small">
        <Icon style={styles.icon} />
        <Typography type="bodySmall" style={styles.text} color="secondary">
          If you cancel your “Unlimited” plan, you can continue to use it until
          your next renewal date on{' '}
          <Typography type="bodySmallBold" style={styles.underscore}>
            {endDateFormatted}
          </Typography>
          . After that date, your account will revert to the “Basic” plan.
        </Typography>

        <TouchableOpacity
          activeOpacity={OPACITY.ACTIVE}
          onPress={() => Linking.openURL(Config.SUBSCRIPTION_POLICY_URL)}
          style={styles.policy}>
          <Typography type="button" color="tertiary">
            Subscription Policy
          </Typography>
        </TouchableOpacity>

        <PrimaryButton
          onPress={() => {
            deepLinkToSubscriptions({ sku: SUBSCRIPTIONS.YEARLY });
            onBack();
          }}>
          Unsubscribe
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
