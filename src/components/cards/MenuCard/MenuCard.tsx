import { Typography } from '@/components/base';
import { TouchableOpacity } from 'react-native';

import ChevronIcon from '@/assets/icons/chevron.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

interface Props {
  title: string;
  onPress: () => void;
}

export const MenuCard = ({ onPress, title }: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.6}
      style={styles.wrapper}>
      <Typography style={styles.title} type="footnoteMedium">
        {title}
      </Typography>
      <ChevronIcon color={palette.text.hints} />
    </TouchableOpacity>
  );
};
