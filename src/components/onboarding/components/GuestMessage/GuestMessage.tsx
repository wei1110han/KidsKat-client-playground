import { Avatar, Typography } from '@/components';
import { PropsWithChildren } from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';

interface Props extends PropsWithChildren {
  avatar: number;
}

export const GuestMessage = ({ children, avatar }: Props) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        <Text>{children}</Text>
      </View>
      <Avatar size={56} type="PET" variation={avatar} />
    </View>
  );
};
