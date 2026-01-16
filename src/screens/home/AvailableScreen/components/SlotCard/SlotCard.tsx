import { Avatar, CardBadge, Typography } from '@/components';
import { CardBadgeVariant } from '@/components/base/CardBadge/CardBadge';
import { ViewMode } from '@/screens/home/constants';
import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { getStyles } from './styles';
import { useData } from './useData';
import { Slot } from '@/bus/availability';

interface SlotCardProps {
  slot: Slot;
  onPress?: (slot: Slot) => void;
  variant?: ViewMode;
}

export const SlotCard: FC<SlotCardProps> = ({
  slot,
  onPress,
  variant = ViewMode.Friends,
}) => {
  const styles = getStyles(variant);
  const { handlePress, showBadge } = useData({
    slot,
    variant,
    onPress,
  });

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.6}>
      {showBadge && (
        <View style={styles.badge}>
          <CardBadge text={ViewMode.Mine} variant={CardBadgeVariant.Corner} />
        </View>
      )}

      <View style={styles.cardContent}>
        <View style={styles.avatar}>
          {slot.avatar && (
            <Avatar variation={slot.avatar} height={75} width={61} type="KID" />
          )}
        </View>

        <View style={styles.textContent}>
          <View style={styles.nameTextContainer}>
            <Typography type="footnoteBold" color="default">
              {slot.name}
            </Typography>
            <Typography type="footnote" color="secondary">
              {' '}
              is available
            </Typography>
          </View>
          <Typography type="footnote" color="secondary">
            {slot.timeLabel}
          </Typography>
        </View>
      </View>
    </TouchableOpacity>
  );
};
