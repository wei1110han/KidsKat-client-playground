import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { Typography } from '@/components';
import { styles } from './styles';
import { dateHandler } from '@/lib';

interface Props {
  style?: StyleProp<TextStyle>;
  isShow?: boolean;
  timeEstimate: string;
}

const TimerView = ({ timeEstimate, style, isShow = true }: Props) =>
  (isShow && (
    <Typography type="hint" color="hints" style={[styles.text, style]}>
      You have made more than 3 unsuccessful attempts, please try again in
      <Typography type="smallerCaption">{` ${dateHandler.getMinutesUntilTargetTime(
        timeEstimate,
      )} `}</Typography>
      minutes
    </Typography>
  )) ||
  null;

export default TimerView;
