import { PropsWithChildren, ReactNode } from 'react';
import { View } from 'react-native';
import { Typography } from '@/components';
import { styles } from './styles';

interface Props extends PropsWithChildren {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  nearTitleRightIcon?: ReactNode;
}

export const Header = ({
  leftIcon,
  rightIcon,
  nearTitleRightIcon,
  children,
}: Props) => {
  return (
    <View style={styles.wrapper}>
      {leftIcon}
      <View style={styles.titleWrapper}>
        <Typography type="smallTitle" style={styles.title}>
          {children}
        </Typography>
        {nearTitleRightIcon}
      </View>
      {rightIcon}
    </View>
  );
};
