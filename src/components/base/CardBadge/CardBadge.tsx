import React from 'react';
import { View, ImageBackground } from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components/base';
import BadgeIcon from './assets/badge.png';
import MoreIcon from './assets/more.svg';

interface Props {
  text: string;
  isMore?: boolean;
}

export const CardBadge = ({ text, isMore = false }: Props) => {
  return (
    <ImageBackground source={BadgeIcon} style={styles.badgeBackground}>
      <View style={styles.content}>
        {isMore && <MoreIcon style={styles.icon} />}
        <Typography type="smallerCaption" style={styles.text}>
          {text}
        </Typography>
      </View>
    </ImageBackground>
  );
};
