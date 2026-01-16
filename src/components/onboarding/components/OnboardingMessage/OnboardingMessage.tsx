import { Avatar } from '@/components';
import { PropsWithChildren } from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';
import { Child } from '@/bus/child';

interface Props extends PropsWithChildren {
  avatar: number;
  avatarType: Child.Type;
}

export const OnboardingMessage = ({ children, avatar, avatarType }: Props) => {
  const messageType = avatarType === 'KID';
  return (
    <View style={styles.wrapper}>
      {messageType && <Avatar height={56} width={56} type={avatarType} variation={avatar} />}
      <View
        style={[
          styles.content,
          messageType ? styles.leftCorner : styles.rightCorner,
        ]}>
        {children}
      </View>
      {!messageType && (
        <Avatar height={56} width={56} type={avatarType} variation={avatar} />
      )}
    </View>
  );
};
