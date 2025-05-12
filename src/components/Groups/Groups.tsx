import { useCallback } from 'react';
import { FlatList, StyleProp, ViewStyle } from 'react-native';
import { Group } from '@/bus/group';
import { SecondaryButton } from '../buttons';
import { Container, Group as GroupCard } from '../base';
import { styles } from './styles';
import { useData } from './useData';
import { ExtendedItem, PaddingKeys, RenderItems, SelectedItem } from './types';

interface Props {
  groups: Group.Item[];
  selected: SelectedItem | null;
  isShownAllBtn?: boolean;
  onSelectGroup: (group: SelectedItem | null) => void;
  size?: PaddingKeys;
  isMine?: boolean;
  isEditable?: boolean;
  containerStyle?: StyleProp<ViewStyle> | undefined;
  onFocus?: (callback: (index: number) => void) => void;
  onPreselect?: (callback: (item: ExtendedItem, index: number) => void) => void;
  onPressAddGroup?: () => void;
}

export const Groups = ({
  groups,
  isMine,
  selected,
  isEditable,
  containerStyle,
  isShownAllBtn = true,
  onSelectGroup,
  onPressAddGroup = () => {},
  onFocus,
  onPreselect,
  ...rest
}: Props) => {
  const { listRef, data, handleClick, handleFocus } = useData({
    groups,
    selected,
    isEditable,
    isShownAllBtn,
    onSelectGroup,
    onPreselect,
    onFocus,
  });

  const renderItem = useCallback(
    ({ item, index }: RenderItems) => {
      if (item.id === 'all') {
        return (
          <GroupCard
            {...rest}
            key={item.id}
            isActive={!selected}
            onPress={() => {
              onSelectGroup(null);
              handleFocus(index);
            }}>
            {item.name}
          </GroupCard>
        );
      } else if (item.id === 'addBtn') {
        return (
          <SecondaryButton
            size="small"
            onPress={() => {
              onPressAddGroup();
              handleFocus(index);
            }}>
            {item.name}
          </SecondaryButton>
        );
      } else {
        return (
          <GroupCard
            {...rest}
            key={item.id}
            isActive={selected?.id === item.id && selected?.type === 'group'}
            onPress={() => handleClick(item, index)}>
            {item.name}
          </GroupCard>
        );
      }
    },
    [selected, rest, handleFocus, onPressAddGroup],
  );

  return (
    <Container gap="small" style={[styles.wrapper, containerStyle]}>
      <FlatList
        horizontal
        data={data}
        ref={listRef}
        contentContainerStyle={styles.list}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
    </Container>
  );
};
