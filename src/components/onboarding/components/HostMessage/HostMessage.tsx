import { Avatar, Typography } from '@/components';
import { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { styles } from './styles';

interface Props extends PropsWithChildren {
  avatar: number;
}

export const HostMessage = ({ children, avatar }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Avatar size={56} type="KID" variation={avatar} />
      <View style={styles.content}>
        <Typography color="secondary" type="footnoteMedium">
          {children}
        </Typography>
      </View>
    </View>
  );
};
