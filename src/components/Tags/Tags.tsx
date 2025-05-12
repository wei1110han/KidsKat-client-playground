import { useCallback, useEffect, useMemo, useRef } from 'react';
import { FlatList, StyleProp, ViewStyle } from 'react-native';
import { Tag } from '@/bus/tag';
import { SecondaryButton } from '../buttons';
import { Container, Tag as TagCard } from '../base';
import { styles } from './styles';

interface SelectedItem {
  id: number | null;
  type: 'tag' | 'group' | null;
}

type ExtendedItem = {
  [K in keyof Tag.Item]: K extends 'id' ? number | string : Tag.Item[K];
} & { isSpecial: boolean };

interface RenderItems {
  item: ExtendedItem;
  index: number;
}

interface Props {
  tags: Tag.Item[];
  selected: SelectedItem | null;
  onSelectTag: (tag: SelectedItem | null) => void;
  isEditable?: boolean;
  hasFriends?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  onUnFocus?: () => void;
  onPressAddTag?: () => void;
}

export const Tags = ({
  onPressAddTag = () => {},
  onSelectTag,
  onUnFocus = () => {},
  tags,
  selected,
  isEditable,
  hasFriends,
  containerStyle,
}: Props) => {
  const flatListRef = useRef<FlatList>(null);

  const data = useMemo(() => {
    const result: ExtendedItem[] = [];
    if (hasFriends && isEditable) {
      result.push({ id: 'addBtn', title: '+ Tag', isSpecial: true, kids: [] });
    }

    tags?.forEach(tag =>
      result.push({ ...tag, isSpecial: false, kids: tag.kids || [] }),
    );
    return result;
  }, [tags, hasFriends, isEditable]);

  const handleFocus = (index: number) => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.5,
      });
    }
  };

  const handleClickTag = useCallback(
    (item: ExtendedItem | null, index: number) => {
      if (selected?.type === 'tag' && selected?.id === item?.id) {
        // Deselect action
        onSelectTag(null);
        onUnFocus();
        return;
      }
      onSelectTag({ id: item?.id as number, type: 'tag' });
      handleFocus(index);
    },
    [onSelectTag, selected],
  );

  const renderItem = useCallback(
    ({ item, index }: RenderItems) => {
      if (item.id === 'addBtn') {
        return (
          <SecondaryButton
            size="small"
            onPress={() => {
              onPressAddTag();
              handleFocus(index);
            }}>
            {item.title}
          </SecondaryButton>
        );
      } else {
        return (
          <TagCard
            isActive={selected?.id === item.id && selected?.type === 'tag'}
            onPress={() => handleClickTag(item, index)}
            key={item.id}>
            {item.title}
          </TagCard>
        );
      }
    },
    [selected, onPressAddTag, handleFocus],
  );

  useEffect(() => {
    if (selected?.type === 'group') {
      return;
    }

    if (selected && !tags.some(({ id }) => id === selected?.id)) {
      onSelectTag(null);
    }
  }, [tags, selected]);

  return (
    <Container gap="small" style={[styles.wrapper, containerStyle]}>
      {data?.length ? (
        <FlatList
          horizontal
          data={data}
          ref={flatListRef}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      ) : null}
    </Container>
  );
};
