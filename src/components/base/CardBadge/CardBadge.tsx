import React from 'react';
import { Platform, View } from 'react-native';
import DropShadow from 'react-native-drop-shadow';
import { styles } from './styles';
import { Typography } from '@/components/base';

import MoreIcon from './assets/more.svg';

import BackgroundIcon from './assets/background.svg';

interface Props {
  text: string;
  isMore?: boolean;
}

export const CardBadge = ({ text, isMore = false }: Props) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        {isMore && <MoreIcon />}
        <Typography
          color="white"
          type="smallerCaption"
          style={{ lineHeight: 13 }}>
          {text}
        </Typography>
      </View>
      <View style={styles.background}>
        {Platform.OS === 'android' ? (
          <DropShadow style={styles.shadowAndroid}>
            <BackgroundIcon />
          </DropShadow>
        ) : (
          <BackgroundIcon style={styles.shadow} />
        )}
      </View>
    </View>
  );
};
