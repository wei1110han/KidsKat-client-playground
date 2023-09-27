import { PropsWithChildren, ReactNode } from 'react';
import { View } from 'react-native';
import { Typography } from '@/components';
import { styles } from './styles';

interface Props extends PropsWithChildren {
  leftIcon?: ReactNode;
}

export const Header = ({ leftIcon, children }: Props) => {
  return (
    <View style={styles.wrapper}>
      {leftIcon}
      <Typography type="subTitle" style={styles.title}>
        {children}
      </Typography>
    </View>
  );
};
