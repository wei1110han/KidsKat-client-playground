import { Event, EVENT_COLORS } from '@/bus/event';
import { View } from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components/base';

interface Props {
  email: Event.ItemEmail;
  type: Event.Types;
}

export const EmailCard = ({ email, type }: Props) => {
  return (
    <View style={[styles.wrapper]}>
      <Typography
        type="bodySmall"
        color={email.status !== 'ACCEPTED' ? 'hints' : 'default'}
        style={styles.text}
        numberOfLines={1}>
        {email.email}
      </Typography>

      {email.status === 'ACCEPTED' && (
        <View style={[styles.label, { backgroundColor: EVENT_COLORS[type] }]}>
          <Typography type="tagLabel" color="white">
            yes
          </Typography>
        </View>
      )}
    </View>
  );
};
