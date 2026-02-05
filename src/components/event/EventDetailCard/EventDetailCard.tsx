import { Event } from '@/bus/event';
import { Typography, TouchableButton } from '@/components';
import { View, ViewStyle } from 'react-native';

import { CompactView, ExtendedView } from './components';
import { getStyles } from './styles';
import { useEventDetails } from './useEventDetails';
import { EventDetailCardVariants } from './constants';

interface Props {
  event: Event.Detail;
  onExpandHosts?: () => void;
  isMine: boolean;
  onOpenLocationModal?: () => void;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: EventDetailCardVariants;
}

export const EventDetailCard = ({
  event,
  onExpandHosts,
  onOpenLocationModal,
  isMine,
  style,
  onPress,
  variant = EventDetailCardVariants.Compact,
}: Props) => {
  const { isPreviouslyAccepted } = useEventDetails({ event, isMine, variant });

  const styles = getStyles({ isMine, isPreviouslyAccepted });

  return (
    <TouchableButton
      disabled={!onPress}
      onPress={onPress}
      style={[styles.wrapper, style]}>
      {variant === EventDetailCardVariants.Extended ? (
        <ExtendedView
          event={event}
          isMine={isMine}
          onOpenLocationModal={onOpenLocationModal}
        />
      ) : (
        <CompactView
          event={event}
          isMine={isMine}
          onOpenLocationModal={onOpenLocationModal}
          onExpandHosts={onExpandHosts}
        />
      )}

      {(isMine || isPreviouslyAccepted) && (
        <View style={styles.label}>
          <Typography type="smallerMediumCaption" color="white">
            {isMine ? 'Mine' : 'Yes'}
          </Typography>
        </View>
      )}
    </TouchableButton>
  );
};
