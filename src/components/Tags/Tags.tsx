import { Tag } from '@/bus/tag';
import { ScrollView } from 'react-native';
import { SecondaryButton, TertiaryButton } from '../buttons';
import { Container, Tag as TagCard } from '../base';
import { styles } from './styles';

import EditIcon from '@/assets/icons/edit.svg';
import { useEffect } from 'react';

interface Props {
  onPressAddTag?: () => void;
  onPressEditTag?: (tag: Tag.Item) => void;

  isEditable?: boolean;

  onSelectTag: (tag: Tag.Item | null) => void;
  tags: Tag.Item[];
  selected: Tag.Item | null;

  hasFriends?: boolean;
}

export const Tags = ({
  onPressAddTag = () => {},
  onPressEditTag = () => {},
  onSelectTag,
  tags,
  selected,
  isEditable,
  hasFriends,
}: Props) => {
  useEffect(() => {
    if (selected && !tags.some(({ id }) => id === selected?.id)) {
      onSelectTag(null);
    }
  }, [tags, selected]);

  return (
    <Container
      gap="small"
      style={[styles.wrapper, !isEditable && styles.withoutMargins]}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        horizontal
        contentContainerStyle={styles.list}>
        {!!tags?.length && (
          <TagCard isActive={!selected} onPress={() => onSelectTag(null)}>
            All
          </TagCard>
        )}
        {tags?.map(tag => (
          <TagCard
            isActive={selected?.id === tag.id}
            onPress={() => onSelectTag(tag)}
            key={tag.id}>
            {tag.title}
          </TagCard>
        ))}
        {hasFriends && isEditable && (
          <SecondaryButton size="small" onPress={onPressAddTag}>
            + Tag
          </SecondaryButton>
        )}
      </ScrollView>

      {selected && isEditable && (
        <TertiaryButton
          rightIcon={EditIcon}
          onPress={() => onPressEditTag(selected)}>
          Edit tag
        </TertiaryButton>
      )}
    </Container>
  );
};
