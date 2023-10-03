import { Event } from '@/bus/event';
import { useMemo } from 'react';
import {
  ImageBackground,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';

import OpenHouseIcon from '@/assets/icons/events/open-house.svg';
import HeadingToIcon from '@/assets/icons/events/heading-to.svg';
import InviteIcon from '@/assets/icons/events/invite.svg';
import Background from './assets/bg.png';

import { Avatar, Typography } from '@/components/base';

import { format } from 'date-fns';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  wrapperStyle?: TouchableOpacityProps['style'];
}

const ICONS = {
  'heading-to': HeadingToIcon,
  'open-house': OpenHouseIcon,
  invite: InviteIcon,
};

export const PlateEventCard = ({
  event,
  onPress = () => {},
  pressable,
  wrapperStyle,
}: Props) => {
  const { styles, color } = getStyles(event.type);
  const Icon = ICONS[event.type];

  const timeRange = useMemo(() => {
    const startTime = format(new Date(event.startTimestamp), 'hh:mm bbb');
    const endTime = format(new Date(event.endTimestamp), 'hh:mm bbb');

    return `${startTime} - ${endTime}`;
  }, []);

  return (
    <TouchableOpacity
      style={[styles.wrapper, wrapperStyle]}
      disabled={!pressable}
      onPress={onPress}>
      <ImageBackground
        style={styles.icon}
        source={Background}
        resizeMode="cover">
        <View style={styles.header}>
          <Icon color={color} />
        </View>
        <View style={styles.reschedule}>
          <>
            <View style={styles.dot} />
            <Typography
              style={styles.rescheduleTitle}
              type="smallCaption"
              color="tertiary">
              2:20 pm - 6:00 pm
            </Typography>
          </>
        </View>
        <Typography
          style={styles.time}
          color="secondary"
          type="subHeadlineSemiBold">
          {timeRange}
        </Typography>

        <View style={styles.footer}>
          <Typography type="headlineMedium" color="secondary">
            {event.creator.name}
          </Typography>
          <Avatar
            style={styles.avatar}
            type={event.creator.type}
            size={36}
            variation={event.creator.avatar}
          />
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};
