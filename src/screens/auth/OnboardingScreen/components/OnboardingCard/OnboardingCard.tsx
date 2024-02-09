import { EVENT_COLORS, EVENT_ICONS, Event } from '@/bus/event';
import { Typography } from '@/components';
import { View } from 'react-native';
import { styles } from './styles';

export interface Props {
  type: Event.Types;
  host: string;
  date: string;
  time: string;
  location: string;
}

export const OnboardingCard = ({ date, host, location, time, type }: Props) => {
  const icon = EVENT_ICONS[type];
  const color = EVENT_COLORS[type];

  return (
    <View style={styles.wrapper}>
      <View style={styles.section}>
        {icon}
        <Typography type="smallTitle" style={{ color }}>
          {host}
        </Typography>
      </View>
      <View style={styles.section}>
        {type === 'INVITE' ? (
          <Typography type="footnoteMedium" color="tertiary">
            Poll
          </Typography>
        ) : (
          <>
            <Typography type="footnoteMedium">{time}</Typography>
            <Typography type="footnoteMedium" color="tertiary">
              {date}
            </Typography>
          </>
        )}
        <Typography type="footnoteMedium" color="tertiary">
          {location}
        </Typography>
      </View>
    </View>
  );
};
