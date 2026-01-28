import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';

import { CardBadge, Avatar, Typography } from '@/components';
import { CardBadgeVariant } from '@/components/base/CardBadge/CardBadge';
import MessageIcon from '@/assets/icons/dot-message.svg';

import { ViewMode, CARD_BADGE_LABEL } from '../../constants';
import { getStyles } from './styles';
import { getPeriodLabel } from '@/helpers/getPeriodLabel';
import { CampItem } from '../../CampScreen/mockData';

interface Props {
  item: CampItem;
  onPress?: () => void;
  variant?: ViewMode;
  showBadge: boolean;
}

export const CardItem: FC<Props> = ({
  item,
  onPress,
  showBadge,
  variant = ViewMode.Friends,
}) => {
  const styles = getStyles(variant);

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
          {item.avatar && (
            <Avatar variation={12} height={75} width={61} type="KID" />
          )}
        </View>

        <View style={styles.textContent}>
          <View style={styles.nameTextContainer}>
            <Typography type="footnoteBold" color="default">
              {item.name}
            </Typography>
            <Typography type="footnote" color="secondary">
              {' '}
              goes to camp
            </Typography>
          </View>
          <Typography
            type="footnote"
            color="secondary"
            style={styles.subtitleText}>
            {item.camp}
          </Typography>
          <Typography type="footnote" color="secondary">
            {getPeriodLabel(item.startDate, item.endDate)}
          </Typography>
        </View>
      </View>

      <View style={styles.messageContainer}>
        <MessageIcon />
        <Typography
          type="bodySmall"
          color="secondary"
          style={styles.messageText}
          numberOfLines={1}
          selectable={false}>
          {item.message}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
