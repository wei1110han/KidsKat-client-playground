import React from 'react';
import { View } from 'react-native';
import { Typography } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { getStyles } from './styles';

interface Props {
  isCurrent?: boolean;
  isChangeButton?: boolean;
}

export const BasicCard: React.FC<Props> = ({
  isCurrent = false,
  isChangeButton = false,
}: Props) => {
  const styles = getStyles(isChangeButton);

  const renderFooterContent = () => {
    if (isChangeButton) {
      return (
        <PrimaryButton style={styles.btn} onPress={() => {}}>
          Change to Basic
        </PrimaryButton>
      );
    }

    const footerText = isCurrent
      ? 'This is your current plan'
      : 'Default plan after unsubscribe';

    return (
      <Typography color="blue" type="footnoteMedium" style={styles.basicText}>
        {footerText}
      </Typography>
    );
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.basicWrapper}>
        <Typography color="blue" type="largeText">
          Basic
        </Typography>
        <Typography type="smallCaption">free</Typography>
      </View>

      <Typography type="bodySemiBold" style={styles.basic}>
        You can create 1 event per month No limit to reply to friends’ events
      </Typography>

      <View style={styles.footer}>{renderFooterContent()}</View>
    </View>
  );
};

export default BasicCard;
