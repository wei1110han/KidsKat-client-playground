import React from 'react';
import { View } from 'react-native';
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
        {isMore && <MoreIcon style={styles.moreIcon} />}
        <Typography color="white" type="smallerCaption">
          {text}
        </Typography>
      </View>
      <View style={styles.background}>
        <BackgroundIcon style={styles.shadow} />
      </View>
    </View>
  );
};
