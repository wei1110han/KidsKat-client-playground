import { Dispatch, ReactNode, SetStateAction, useEffect } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ViewProps,
} from 'react-native';
import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import { useAnimation } from './useAnimation';
import { OPACITY } from '@/constants';

export interface Props<Item extends Object> extends ViewProps {
  onChange: (item: Item) => void;
  data: Item[];

  idKey: keyof Item;
  selectedId?: number | string;

  renderTitle: ReactNode;
  renderItem: (item: Item) => ReactNode;

  editable?: boolean;
  error?: string;
  maxHeight?: number;

  setIsOpened?: Dispatch<SetStateAction<boolean>>;
}

export const PrimarySelect = <Item extends Object>({
  data,
  idKey,
  onChange,
  renderItem,
  renderTitle,
  selectedId,
  editable,
  error,
  maxHeight,
  setIsOpened: _setIsOpened = () => {},
  ...rest
}: Props<Item>) => {
  const styles = getStyles({ editable, error });
  const { height, isOpened, rotate, setIsOpened } = useAnimation({
    length: data.length,
    maxHeight,
  });

  useEffect(() => {
    _setIsOpened(isOpened);
  }, [isOpened]);

  const onSelect = (item: Item) => () => {
    onChange(item);
    setIsOpened(false);
  };

  return (
    <View {...rest} style={rest.style}>
      <View>
        <Pressable style={styles.field} onPress={() => setIsOpened(!isOpened)}>
          <Text>{renderTitle}</Text>

          <Animated.View style={[{ transform: [{ rotate }] }]}>
            <ArrowIcon color={palette.text.default} />
          </Animated.View>
        </Pressable>
        <Text style={styles.error}>{error}</Text>
      </View>

      <Animated.View style={[styles.dropdown, { height }]}>
        <ScrollView style={styles.content} nestedScrollEnabled>
          {data.map((item, index) => (
            <View
              style={[
                styles.option,
                data.length - 1 === index && styles.lastOption,
              ]}
              key={item[idKey] as string}>
              <TouchableOpacity
                activeOpacity={OPACITY.ACTIVE}
                style={styles.button}
                onPress={onSelect(item)}>
                {renderItem(item)}

                <View
                  style={[
                    styles.circle,
                    item[idKey] === selectedId && styles.active,
                  ]}>
                  {item[idKey] === selectedId && (
                    <CheckMarkIcon
                      color={palette.icon.stroke}
                      height={18}
                      width={18}
                    />
                  )}
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </Animated.View>
    </View>
  );
};
