import { Event } from '@/bus/event';
import { Typography, TouchableButton, Avatar } from '@/components';
import { View, ViewStyle, ListRenderItem, FlatList } from 'react-native';
import { useCallback } from 'react';
import { Child } from '@/bus/child';

import { CompactView, ExtendedView } from './components';
import { getStyles } from './styles';
import { useEventDetails } from './useEventDetails';
import { EventDetailCardVariants } from './constants';
import { useData } from './useData';

interface Props {
  event: Event.Detail;
  onExpandHosts?: () => void;
  isMine: boolean;
  onOpenLocationModal?: () => void;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: EventDetailCardVariants;
  withSharedKids?: boolean;
}

export const EventDetailCard = ({
  event,
  onExpandHosts,
  onOpenLocationModal,
  isMine,
  style,
  onPress,
  withSharedKids = false,
  variant = EventDetailCardVariants.Compact,
}: Props) => {
  const { hostFamily } = useData({ event });

  const { isPreviouslyAccepted } = useEventDetails({ event, isMine, variant });

  const styles = getStyles({ isMine, isPreviouslyAccepted });

  // const showSharedGuests =
  //   isMine &&
  //   !!event.guestKids?.length &&
  //   withSharedKids &&
  //   event.type !== 'INVITE';
  const showSharedGuests = false; // Temporary commented before change request will be approved

  const renderGuestKid: ListRenderItem<Child.Item> = useCallback(
    ({ item: kid }) => (
      <View style={styles.sharedWithKid}>
        <Avatar variation={kid.avatar} type={kid.type} height={44} width={44} />

        <Typography
          selectable={false}
          type="caption"
          color="secondary"
          numberOfLines={1}>
          {kid.name}
        </Typography>
      </View>
    ),
    [styles.sharedWithKid],
  );

  return (
    <View style={style}>
      <TouchableButton
        disabled={!onPress}
        onPress={onPress}
        style={styles.wrapper}>
        {variant === EventDetailCardVariants.Extended ? (
          <ExtendedView event={event} isMine={isMine} hostFamily={hostFamily} />
        ) : (
          <CompactView
            event={event}
            isMine={isMine}
            onOpenLocationModal={onOpenLocationModal}
            onExpandHosts={onExpandHosts}
            hostFamily={hostFamily}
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

      {showSharedGuests && (
        <View style={styles.sharedWith}>
          <Typography type="headline">Shared with:</Typography>

          <FlatList
            horizontal
            data={event.guestKids}
            keyExtractor={(kid) => kid.id?.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sharedWithAvatars}
            renderItem={renderGuestKid}
          />
        </View>
      )}
    </View>
  );
};
