import { Typography } from '@/components/base';
import { ColouredBackgroundButton } from '@/components/buttons';
import { View } from 'react-native';
import { getStyles } from './styles';

interface Props {
  price: string;
  isCurrent?: boolean;
  isTrial?: boolean;
  isUnlimitedButton?: boolean;
  endDate?: string;
}

export const UnlimitedCard = ({
  price,
  isCurrent = false,
  isTrial = false,
  isUnlimitedButton = true,
  endDate,
}: Props) => {
  const styles = getStyles();

  return (
    <View style={styles.wrapper}>
      <View style={styles.unlimitedWrapper}>
        <Typography color="pink" type="largeText">
          Unlimited
        </Typography>
        <Typography type="smallCaption">${price} / year</Typography>
      </View>
      <Typography type="bodySemiBold" style={styles.unlimited}>
        Unlimited access to all features
      </Typography>
      {isCurrent && (
        <Typography
          color="pink"
          type="footnoteMedium"
          style={styles.unlimitedText}>
          This is your current plan
        </Typography>
      )}
      <View
        style={[styles.footer, !isUnlimitedButton && { alignItems: 'center' }]}>
        {isUnlimitedButton ? (
          <ColouredBackgroundButton
            onPress={() => {}}
            text={
              isTrial
                ? 'Continue with Unlimited after trial ends'
                : 'Continue with “Unlimited”'
            }
            color="pink"
          />
        ) : (
          <Typography type="smallCaption">
            Next renew on{' '}
            <Typography style={styles.underlineText} type="smallCaption">
              {endDate}
            </Typography>
          </Typography>
        )}
      </View>
    </View>
  );
};
