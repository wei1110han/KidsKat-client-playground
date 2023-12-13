import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Typography, BadgeButton as NativeBadgeButton } from '@/components';
import { useData } from './useData';

interface Props extends BottomTabBarButtonProps {}

export const BadgeButton = ({ children, ...rest }: Props) => {
  const { count } = useData();

  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.6}
      style={[rest.style, styles.wrapper]}>
      <View style={styles.content}>
        {children}
        {!!count && (
          <View style={styles.badge}>
            <Typography type="badge" color="white">
              {count}
            </Typography>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
