import React, { useMemo } from 'react';

import { Typography } from '@/components/base';
import { ColouredBackgroundButton } from '@/components/buttons';
import { styles } from './styles';
import { View } from 'react-native';

interface Props {
  isActive: boolean;
  isTrial: boolean;
  isDefaultScreen: boolean;
  endDate: string;
  onPress: () => void;
}

export const FullFooter: React.FC<Props> = ({
  isActive,
  isTrial,
  isDefaultScreen,
  endDate,
  onPress,
}: Props) => {
  const text = useMemo(() => {
    if (!isDefaultScreen && !isActive) {
      return 'Get Unlimited';
    }

    if (isDefaultScreen) {
      if (!isActive && isTrial) {
        return 'Continue with Unlimited\nafter trial ends';
      }

      if (isActive && isTrial) {
        return 'Continue with Unlimited';
      }

      if (!isActive && !isTrial) {
        return 'Get Unlimited';
      }
    }

    return 'Continue with Unlimited';
  }, [isTrial, isActive, isDefaultScreen]);

  const button = useMemo(() => {
    if (!isDefaultScreen) {
      return (
        <Typography color="tertiary" type="footnoteMedium">
          Next renew on{' '}
          <Typography
            style={styles.underscore}
            color="tertiary"
            type="footnoteMedium">
            {endDate}
          </Typography>
        </Typography>
      );
    }

    return (
      <ColouredBackgroundButton
        style={[
          styles.button,
          !isActive && isTrial && isDefaultScreen && { borderRadius: 20 },
        ]}
        onPress={onPress}
        color="pink">
        {text}
      </ColouredBackgroundButton>
    );
  }, [isTrial, isActive, isDefaultScreen]);

  return (
    <View style={styles.footer}>
      {isActive && (
        <Typography type="footnoteMedium" color="pink">
          This is your current plan
        </Typography>
      )}

      {button}
    </View>
  );
};
