import React from 'react';
import { View } from 'react-native';
import { Typography } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { getStyles } from './styles';

interface Props {
  isActive: boolean;
  isTrial: boolean;
}

export const BasicPlan: React.FC<Props> = ({ isActive, isTrial }: Props) => {
  const styles = getStyles(isActive);

  const renderFooterContent = () => {
    if (!isActive) {
      return (
        <PrimaryButton style={styles.btn} onPress={() => {}}>
          Change to Basic
        </PrimaryButton>
      );
    }

    const footerText = isTrial
      ? 'Default plan after trial ends'
      : 'This is your current plan';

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
