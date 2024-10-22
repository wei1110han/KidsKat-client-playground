import { Typography } from '@/components';
import { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { styles } from './styles';

export const GuestMessage = ({ children }: PropsWithChildren) => {
  return (
    <View style={styles.content}>
      <Typography color="secondary" type="footnoteMedium">
        {children}
      </Typography>
    </View>
  );
};
