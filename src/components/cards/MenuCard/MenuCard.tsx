import { Typography } from '@/components/base';
import { TouchableOpacity } from 'react-native';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

import ChevronIcon from '@/assets/icons/chevron.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import { OPACITY } from '@/constants';

interface Props {
  title: string;
  onPress: () => void;
  successful?: boolean;
  disabled?: boolean;
  Icon?: FC<SvgProps>;
  color?: string;
}

export const MenuCard = ({
  onPress,
  title,
  successful,
  disabled,
  Icon,
  color,
}: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={OPACITY.ACTIVE}
      disabled={disabled || successful}
      style={styles.wrapper}>
      {Icon && <Icon color={color} />}

      <Typography style={styles.title} type="footnoteMedium">
        {title}
      </Typography>
      {disabled ? null : successful ? (
        <CheckMarkIcon height={16} width={16} color={palette.text.default} />
      ) : (
        <ChevronIcon color={palette.text.hints} />
      )}
    </TouchableOpacity>
  );
};
