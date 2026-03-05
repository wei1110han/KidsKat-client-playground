import { Poll } from '@/bus/poll';
import { Typography } from '@/components/base';
import { Text, TouchableOpacity, View } from 'react-native';

import PersonIcon from '@/assets/icons/person.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { OPACITY } from '@/constants';

interface Props {
  option: Poll.Option;
  onPress?: (option: Poll.Option) => void;
  isLast: boolean;
  isFirst: boolean;
  selected: boolean;
}

export const Option = ({
  option,
  onPress,
  isLast,
  selected,
  isFirst,
}: Props) => {
  return (
    <TouchableOpacity
      style={[
        styles.wrapper,
        isLast && styles.last,
        isFirst && styles.first,
        selected && styles.active,
      ]}
      activeOpacity={OPACITY.NONE}
      onPress={() => onPress?.(option)}
      disabled={!onPress}>
      <Text>
        <Typography type="bodySemiBold" color={selected ? 'white' : 'default'}>
          {option.staticTimeRange}{' '}
        </Typography>
        <Typography type="bodySmall" color={selected ? 'white' : 'tertiary'}>
          {option.staticDate}
        </Typography>
      </Text>

      <View style={styles.counter}>
        <PersonIcon color={palette.text[selected ? 'white' : 'default']} />
        <Typography type="bodySemiBold" color={selected ? 'white' : 'default'}>
          {option.voted + +selected}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
