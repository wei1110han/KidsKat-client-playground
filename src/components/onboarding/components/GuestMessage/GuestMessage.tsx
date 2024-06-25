import { Avatar, Typography } from '@/components';
import { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { styles } from './styles';

interface Props extends PropsWithChildren {}

export const GuestMessage = ({ children }: Props) => {
  return (
    <View style={styles.content}>
      <Typography color="secondary" type="footnoteMedium">
        {children}
      </Typography>
    </View>
  );
};
