import { TouchableOpacity, View, ViewProps } from 'react-native';
import { styles } from './styles';
import { IconButton, Typography } from '@/components';
import { useMemo } from 'react';

export interface Props extends ViewProps {
  count: number;
  onPress: () => void;
  icon: ViewProps['children'];
  padding: number;
}

export const BadgeButton = ({ count, icon, padding, ...rest }: Props) => {
  const _count = useMemo(() => (count > 99 ? '99+' : count), [count]);

  return (
    <IconButton
      {...rest}
      padding={padding}
      style={[rest.style, styles.wrapper]}>
      <View style={styles.content}>
        {icon}
        {!!count && (
          <View style={styles.badge}>
            <Typography type="badge" color="white">
              {_count}
            </Typography>
          </View>
        )}
      </View>
    </IconButton>
  );
};
