import { View } from 'react-native';
import { styles } from './styles';

import { Poll as PollNamespace } from '@/bus/poll';
import { Option } from './components';

interface Props {
  items: PollNamespace.Option[];

  onChange?: (items: PollNamespace.Option[]) => void;
  selected?: PollNamespace.Option[];
}

export const Poll = ({ items, onChange, selected = [] }: Props) => {
  const _onChange = () =>
    !onChange
      ? undefined
      : (option: PollNamespace.Option) => {
          const index = selected.findIndex(({ id }) => id === option.id);

          console.log(index);

          if (index === -1) {
            return onChange([...selected, option]);
          }

          onChange([...selected.slice(0, index), ...selected.slice(index + 1)]);
        };

  console.log(selected);

  return (
    <View style={styles.wrapper}>
      {items.map((option, i) => (
        <Option
          key={option.id}
          option={option}
          isFirst={!i}
          isLast={i === items.length - 1}
          onPress={_onChange()}
          selected={selected.some(({ id }) => id === option.id)}
        />
      ))}
    </View>
  );
};
