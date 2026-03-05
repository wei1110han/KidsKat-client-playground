import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components';
import { useData } from './useData';
import { OPACITY } from '@/constants';
import { NotificationCountType } from '@/types';

interface Props extends Omit<BottomTabBarButtonProps, 'children'> {
  children?: React.ReactNode;
  type?: NotificationCountType;
}

export const BadgeButton = ({
  children,
  type = NotificationCountType.TOTAL,
  ...rest
}: Props) => {
  const { count } = useData({ type });

  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={OPACITY.ACTIVE}
      style={[rest.style, styles.wrapper]}>
      <View style={styles.content}>
        {children}
        {!!count && (
          <View style={styles.badge}>
            <Typography type="badge" color="white" style={styles.countText}>
              {count}
            </Typography>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
