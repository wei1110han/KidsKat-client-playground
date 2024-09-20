import { Event, EVENT_COLORS } from '@/bus/event';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { TouchableOpacity } from 'react-native';
import { Typography } from '@/components/base';
import { EmailCard } from './components';

interface Props {
  eventType: Event.Types;
  emails: Event.Item['eventEmailInvitations'];
  isMine: boolean;
}

export const Emails = ({ emails, isMine, eventType }: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const sorted = useMemo(
    () =>
      [...(emails ?? [])].sort((prev, current) =>
        prev.status === 'ACCEPTED' && current.status !== 'ACCEPTED' ? -1 : 1,
      ),
    [emails],
  );

  if (!isMine || !emails.length) {
    return <></>;
  }

  return (
    <View style={styles.wrapper}>
      {!isExpanded && (
        <TouchableOpacity
          onPress={() => setIsExpanded(true)}
          activeOpacity={0.6}>
          <Typography
            type="footnote"
            style={{ color: EVENT_COLORS[eventType] }}>
            Guests from email
          </Typography>
        </TouchableOpacity>
      )}

      {isExpanded && (
        <View style={styles.content}>
          {sorted.map(email => (
            <EmailCard key={email.id} email={email} type={eventType} />
          ))}
        </View>
      )}
      {isExpanded && (
        <TouchableOpacity
          style={styles.showLess}
          onPress={() => setIsExpanded(false)}
          activeOpacity={0.6}>
          <Typography
            type="footnote"
            style={{ color: EVENT_COLORS[eventType] }}>
            show less
          </Typography>
        </TouchableOpacity>
      )}
    </View>
  );
};
