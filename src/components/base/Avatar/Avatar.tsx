import { View, ViewProps } from 'react-native';

import { Avatars } from '@/assets/icons/avatars';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';
import { getStyles } from './styles';
import { Child } from '@/bus/child';

interface Props extends ViewProps {
  variation?: number;
  size?: number;
  type?: Child.Type | 'PARENT';
}

export const Avatar = ({
  type = 'KID',
  variation = 0,
  size = 48,
  ...rest
}: Props) => {
  const Variations = Avatars[type];

  const Icon = (Variations[variation] || Variations[0]) as FC<SvgProps>;
  const styles = getStyles(size);

  return (
    <View {...rest} style={[styles.wrapper, rest.style]}>
      <Icon height={size} width={size} />
    </View>
  );
};
