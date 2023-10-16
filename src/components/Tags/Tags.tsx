import { Tag } from '@/bus/tag';
import { ScrollView } from 'react-native';
import { SecondaryButton, TertiaryButton } from '../buttons';
import { Container, Tag as TagCard } from '../base';
import { styles } from './styles';

import EditIcon from '@/assets/icons/edit.svg';

interface Props {
  onPressAddTag: () => void;
  onPressEditTag: (tag: Tag.Item) => void;
  onSelectTag: (tag: Tag.Item | null) => void;

  tags: Tag.Item[];
  selected: Tag.Item | null;
}

export const Tags = ({
  onPressAddTag,
  onPressEditTag,
  onSelectTag,
  tags,
  selected,
}: Props) => {
  return (
    <Container gap="small" style={styles.wrapper}>
      <ScrollView horizontal contentContainerStyle={styles.list}>
        <TagCard isActive={!selected} onPress={() => onSelectTag(null)}>
          All
        </TagCard>
        {tags.map(tag => (
          <TagCard
            isActive={selected?.id === tag.id}
            onPress={() => onSelectTag(tag)}
            key={tag.id}>
            {tag.name}
          </TagCard>
        ))}
        <SecondaryButton size="small" onPress={onPressAddTag}>
          + Add
        </SecondaryButton>
      </ScrollView>

      {selected && (
        <TertiaryButton
          rightIcon={EditIcon}
          onPress={() => onPressEditTag(selected)}>
          Edit tag
        </TertiaryButton>
      )}
    </Container>
  );
};
