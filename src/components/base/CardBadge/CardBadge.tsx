import { Typography } from '@/components/base';
import React from 'react';
import { Platform, View } from 'react-native';
import DropShadow from 'react-native-drop-shadow';

import MoreIcon from './assets/more.svg';

import BackgroundIcon from './assets/background.svg';
import { getStyles } from './styles';

export enum CardBadgeVariant {
  Default = 'default',
  Corner = 'Corner',
}

interface Props {
  text: string;
  variant?: CardBadgeVariant;
  isMore?: boolean;
}

export const CardBadge = ({
  text,
  isMore = false,
  variant = CardBadgeVariant.Default,
}: Props) => {
  const styles = getStyles(variant);
  const isCornerStyle = variant === CardBadgeVariant.Corner;

  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        {isMore && <MoreIcon />}
        <Typography
          color="white"
          type={isCornerStyle ? 'smallerMediumCaption' : 'smallerCaption'}
          style={{ lineHeight: 13 }}>
          {text}
        </Typography>
      </View>

      {!isCornerStyle && (
        <View style={styles.background}>
          {Platform.OS === 'android' ? (
            <DropShadow style={styles.shadowAndroid}>
              <BackgroundIcon />
            </DropShadow>
          ) : (
            <BackgroundIcon style={styles.shadow} />
          )}
        </View>
      )}
    </View>
  );
};
