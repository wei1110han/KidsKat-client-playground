import { View, ViewProps } from 'react-native';

import { Avatars } from '@/assets/icons/avatars';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';
import { getStyles } from './styles';

interface Props extends ViewProps {
  type?: keyof typeof Avatars;
  size?: number;
}

export const Avatar = ({ type = 0, size = 48, ...rest }: Props) => {
  const Icon = (Avatars[type] || Avatars[0]) as FC<SvgProps>;
  const styles = getStyles(size);

  return (
    <View {...rest} style={[styles.wrapper, rest.style]}>
      <Icon height={size} width={size} />
    </View>
  );
};
