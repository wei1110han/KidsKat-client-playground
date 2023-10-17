import { View } from 'react-native';
import { styles } from './styles';

import { Option } from './components';

interface Props<T> {
  selected: T | null;
  options: T[];

  idKey: keyof T;
  titleKey: keyof T;
  onSelect: (value: T) => void;
}

export const TypeSelectors = <T,>({
  idKey,
  titleKey,
  onSelect,
  options,
  selected,
}: Props<T>) => {
  return (
    <View style={styles.wrapper}>
      {options.map(option => (
        <Option
          onPress={() => onSelect(option)}
          isActive={selected?.[idKey] === option[idKey]}
          key={option[idKey] as string}>
          {option[titleKey] as string}
        </Option>
      ))}
    </View>
  );
};
