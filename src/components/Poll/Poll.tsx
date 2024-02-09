import { View } from 'react-native';
import { styles } from './styles';

import { Poll as PollNamespace } from '@/bus/poll';
import { Option } from './components';

interface Props {
  items: PollNamespace.Option[];
}

export const Poll = ({ items }: Props) => {
  return (
    <View style={styles.wrapper}>
      {items.map((option, i) => (
        <Option
          key={option.id}
          option={option}
          isLast={i === items.length - 1}
        />
      ))}
    </View>
  );
};
