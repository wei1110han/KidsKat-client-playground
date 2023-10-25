import { Typography } from '@/components/base';
import { TouchableOpacity } from 'react-native';

import ChevronIcon from '@/assets/icons/chevron.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';

interface Props {
  title: string;
  onPress: () => void;
  successful?: boolean;
}

export const MenuCard = ({ onPress, title, successful }: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.6}
      disabled={successful}
      style={styles.wrapper}>
      <Typography style={styles.title} type="footnoteMedium">
        {title}
      </Typography>
      {successful ? (
        <CheckMarkIcon height={16} width={16} color={palette.text.default} />
      ) : (
        <ChevronIcon color={palette.text.hints} />
      )}
    </TouchableOpacity>
  );
};
