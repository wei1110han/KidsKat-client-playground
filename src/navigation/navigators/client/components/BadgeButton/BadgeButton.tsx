import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components';
import { useData } from './useData';

interface Props extends BottomTabBarButtonProps {}

export const BadgeButton = ({ children, ...rest }: Props) => {
  // const { count } = useData();
  const count = 1;

  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.6}
      style={[rest.style, styles.wrapper]}>
      <View style={styles.content}>
        {children}
        {!!count && (
          <View style={styles.badge}>
            <Typography type="badge" color="white" style={{ lineHeight: 16.5 }}>
              {count}
            </Typography>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
