import { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { Option } from './components';
import { getStyles } from './styles';

interface Props<T> {
  selected: T | null;
  options: T[];

  idKey: keyof T;
  titleKey: keyof T;
  onSelect: (value: T) => void;

  scrollable?: boolean;
}

export const TypeSelectors = <T,>({
  idKey,
  titleKey,
  onSelect,
  options,
  selected,
  scrollable,
}: Props<T>) => {
  const styles = getStyles();

  const wrapper = (children: ReactNode[]) =>
    scrollable ? (
      <View style={styles.wrapperParent}>
        <View style={styles.wrapperBase}>
          <ScrollView
            horizontal
            contentContainerStyle={styles.scrollViewContainer}
            showsHorizontalScrollIndicator={false}>
            {children}
          </ScrollView>
        </View>
      </View>
    ) : (
      <View style={[styles.wrapperBase, styles.view]}>{children}</View>
    );

  return wrapper(
    options.map((option) => (
      <Option
        length={options.length}
        scrollable={scrollable}
        onPress={() => onSelect(option)}
        isActive={selected?.[idKey] === option[idKey]}
        key={option[idKey] as string}>
        {option[titleKey] as string}
      </Option>
    )),
  );
};
