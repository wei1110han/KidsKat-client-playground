import React, { useMemo } from 'react';

import { Typography } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { styles } from './styles';

interface Props {
  isActive: boolean;
  isTrial: boolean;
  isDefaultScreen: boolean;
  onPress: () => void;
}

export const BasicFooter: React.FC<Props> = ({
  isActive,
  isTrial,
  isDefaultScreen,
  onPress,
}: Props) => {
  const text = useMemo(() => {
    if (isTrial) {
      return 'Default plan after trial ends';
    }

    if (!isActive && !isTrial) {
      return 'This is your current plan';
    }

    if (isActive) {
      return 'Default plan after unsubscribe';
    }

    return '';
  }, [isTrial, isActive]);

  if (!isActive && !isDefaultScreen) {
    return <PrimaryButton onPress={onPress}>Change to Basic</PrimaryButton>;
  }

  return (
    <Typography color="blue" type="footnoteMedium" style={styles.text}>
      {text}
    </Typography>
  );
};
