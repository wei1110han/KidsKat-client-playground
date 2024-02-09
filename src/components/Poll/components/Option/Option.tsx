import { Poll } from '@/bus/poll';
import { Typography } from '@/components/base';
import { Text, TouchableOpacity, View } from 'react-native';

import PersonIcon from '@/assets/icons/person.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

interface Props {
  option: Poll.Option;
  onPress?: () => void;
  isLast: boolean;
}

export const Option = ({ option, onPress, isLast }: Props) => {
  return (
    <TouchableOpacity
      style={[styles.wrapper, isLast && styles.last]}
      activeOpacity={0.6}
      onPress={onPress}
      disabled={!onPress}>
      <Text>
        <Typography type="bodySemiBold">{option.staticTimeRange} </Typography>
        <Typography type="bodySmall" color="tertiary">
          {option.staticDate}
        </Typography>
      </Text>

      <View style={styles.counter}>
        <PersonIcon color={palette.text.default} />
        <Typography type="bodySemiBold">{option.voted}</Typography>
      </View>
    </TouchableOpacity>
  );
};
