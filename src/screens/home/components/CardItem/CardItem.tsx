import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';

import { CardBadge, Avatar, Typography } from '@/components';
import { CardBadgeVariant } from '@/components/base/CardBadge/CardBadge';

import {
  ViewMode,
  CARD_BADGE_LABEL,
  HomeScreenTabs,
  CARD_TITLE,
} from '../../constants';
import { getStyles } from './styles';
import {
  getPeriodLabelWithTime,
  getPeriodLabel,
} from '@/helpers/getPeriodLabel';
import { MockItem } from '../../mockData';
import { Event } from '@/bus/event/namespace';
import { NoteAccordion } from '@/components/modals/EventDetailModal/components/NoteField/components';

interface Props {
  item: Event.Item | MockItem;
  onPress?: () => void;
  variant?: ViewMode;
  showBadge: boolean;
  type: HomeScreenTabs.HEADING | HomeScreenTabs.CAMP | HomeScreenTabs.AVAILABLE;
}

export const CardItem: FC<Props> = ({
  item,
  type,
  onPress,
  showBadge,
  variant = ViewMode.Friends,
}) => {
  const styles = getStyles(variant);

  const timeLabel =
    type === HomeScreenTabs.AVAILABLE
      ? getPeriodLabelWithTime(item.startDate, item.endDate)
      : getPeriodLabel(item.startDate, item.endDate);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.6}>
      {showBadge && (
        <View style={styles.badge}>
          <CardBadge
            text={CARD_BADGE_LABEL[variant]}
            variant={CardBadgeVariant.Corner}
          />
        </View>
      )}

      <View style={styles.cardContent}>
        <View style={styles.avatar}>
          {item.eventIcon && (
            <Avatar
              variation={item.eventIcon}
              height={75}
              width={61}
              type="KID"
            />
          )}
        </View>

        <View style={styles.textContent}>
          <View style={styles.nameTextContainer}>
            <Typography type="footnoteBold" color="default">
              {item?.createdByUser?.name || 'Unknown'}
            </Typography>
            <Typography type="footnote" color="secondary">
              {CARD_TITLE[type]}
            </Typography>
          </View>
          <Typography
            type="footnote"
            color="secondary"
            style={styles.subtitleText}>
            {item.location || 'Unknown'}
          </Typography>
          <Typography type="footnote" color="secondary">
            {timeLabel}
          </Typography>
        </View>
      </View>

      {item.note && <NoteAccordion note={item.note} />}
    </TouchableOpacity>
  );
};
