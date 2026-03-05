import { DISABLED_EVENT_ICONS, EVENT_ICONS, Event } from '@/bus/event';
import { useCallback, useMemo } from 'react';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  useWindowDimensions,
  View,
} from 'react-native';
import { getStyles } from './styles';
import { Typography, CardBadge } from '@/components/base';
import { getTimeRange } from '@/helpers';
import {
  DISABLED_INVITE_EVENT_ICONS,
  INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import moment from 'moment-timezone';
import { useUpdateEventView } from '@/hooks';
import { OPACITY } from '@/constants';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: () => void;
  wrapperStyle?: TouchableOpacityProps['style'];
  viewed?: boolean;
  isMine?: boolean;
  familyId: number;
}

export const PlateEventCard = ({
  event,
  onPress = () => {},
  pressable,
  wrapperStyle,
  isMine,
  familyId,
}: Props) => {
  const { onViewEventItem } = useUpdateEventView();
  const { width } = useWindowDimensions();

  const { styles } = getStyles({ width });

  const myGuests = useMemo(
    () => event.guestKids?.filter((kid) => familyId === kid.familyId) || [],
    [event, familyId],
  );

  const isGrayColor =
    !myGuests.some(({ status }) => status === 'COMING') && !isMine;

  const InviteIcon = (
    isGrayColor ? DISABLED_INVITE_EVENT_ICONS : INVITE_EVENT_ICONS
  )[event?.eventIcon ?? 1];

  const eventIcon = (isGrayColor ? DISABLED_EVENT_ICONS : EVENT_ICONS)[
    event.type
  ];
  const icon = event.type === 'INVITE' ? InviteIcon : eventIcon;

  const timeRange = useMemo(
    () => getTimeRange(event.startDate, event.endDate),
    [event],
  );

  const isDifferentDays = useMemo(
    () =>
      moment(event.startDate).format('YYYY/MM/DD') !==
      moment(event.endDate).format('YYYY/MM/DD'),
    [event],
  );

  const date = useMemo(
    () =>
      `${moment(event.startDate).format('ddd MM/DD')} - ${moment(
        event.endDate,
      ).format('ddd MM/DD')}`,
    [event],
  );

  const name = useMemo(() => {
    const hostKids = [...(event.hostKids ?? [])].sort(
      (prev, curr) => prev.id - curr.id,
    );

    return (
      <>
        {hostKids?.[0]?.name}
        {hostKids?.length > 1 && <Text>...</Text>}
      </>
    );
  }, [event.hostKids]);

  const onClickCard = useCallback(
    (item: Event.Item) => {
      onViewEventItem(item, onPress);
    },
    [onViewEventItem, onPress],
  );

  return (
    <TouchableOpacity
      style={[styles.wrapper, isGrayColor && styles.isNotReacted, wrapperStyle]}
      disabled={!pressable}
      activeOpacity={OPACITY.ACTIVE}
      onPress={() => onClickCard(event)}>
      <View style={styles.header}>{icon}</View>
      <View style={styles.footer}>
        <Typography
          style={styles.time}
          color="tertiary"
          type="subHeadlineSemiBold"
          ellipsizeMode="tail"
          numberOfLines={1}>
          {isDifferentDays ? date : timeRange}
        </Typography>

        <Typography
          style={styles.childName}
          numberOfLines={1}
          type="headlineLight"
          color="secondary">
          {name}
        </Typography>
      </View>
      {isMine && (
        <View style={styles.mine}>
          <CardBadge text="mine" />
        </View>
      )}
    </TouchableOpacity>
  );
};
