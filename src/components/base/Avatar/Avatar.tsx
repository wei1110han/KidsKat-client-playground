import { View, ViewProps } from 'react-native';

import { Avatars } from '@/assets/icons/avatars';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';
import { getStyles } from './styles';
import { Child } from '@/bus/child';
import palette from '@/themes/palettes/light.palette';

interface Props extends ViewProps {
  variation?: number;
  height?: number;
  width?: number;
  type?: Child.Type | 'PARENT';
  disabled?: boolean;
}

export const Avatar = ({
  type = 'KID',
  variation = 0,
  height = 48,
  width = 48,
  disabled,
  ...rest
}: Props) => {
  const Variations = Avatars[type || 'KID'];

  const Icon = (Variations?.[variation] || Variations[0]) as FC<SvgProps>;
  const styles = getStyles(height, width);

  return (
    <View {...rest} style={[styles.wrapper, rest.style]}>
      <Icon
        color={disabled ? palette.text.disabled : undefined}
        height={height}
        width={width}
      />
    </View>
  );
};
