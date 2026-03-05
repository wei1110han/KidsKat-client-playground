import { Typography } from '@/components/base';
import { TouchableOpacity } from 'react-native';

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
}

export const MenuCard = ({ onPress, title, successful, disabled }: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={OPACITY.ACTIVE}
      disabled={disabled || successful}
      style={styles.wrapper}>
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
