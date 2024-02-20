import { Container } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { FamilyCard, ChildOptionCard } from '@/components/cards';
import { useData } from './useData';
import { FlatList } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
import { Family } from '@/bus/family';
import { Friend } from '@/bus/friend';
import { styles } from './styles';
import { Child } from '@/bus/child';
import { getNewArr } from '@/helpers';
import { Tags } from '@/components/Tags';
import { PrimaryButton } from '@/components/buttons';

interface Props {
  onClose: () => void;
  visible: boolean;

  value: Child.Item[];
  onChange: (value: Child.Item[]) => void;
}

export const FriendPickerModal = ({
  onClose,
  visible,
  onChange,
  value,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[]>([]);
  const { tags, selectedTag, setSelectedTag, families, family, setFamily } =
    useData();

  console.log(families);

  const transformFamily = useCallback(
    (family: Friend.Item): Family.Item => ({
      ...family,
      kidsCount: 0,
      parentsCount: 0,
    }),
    [],
  );

  useEffect(() => {
    setChildren(value);
  }, [value]);

  const onSubmit = () => {
    onChange(children);
    onClose();
  };

  useEffect(() => {
    setFamily(null);
  }, [visible]);

  return (
    <ActionSheetLayout title="Pick friends" visible={visible} onClose={onClose}>
      {!family && (
        <Tags onSelectTag={setSelectedTag} selected={selectedTag} tags={tags} />
      )}

      {family ? (
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.listContainer}
          data={family.kids}
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) => (
            <ChildOptionCard
              child={item}
              isSelected={children.some(({ id }) => id === item.id)}
              onPress={() =>
                setChildren(
                  getNewArr({
                    entities: children,
                    entity: item,
                    key: 'id',
                  }),
                )
              }
            />
          )}
        />
      ) : (
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.listContainer}
          data={families}
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) =>
            selectedTag ? (
              <ChildOptionCard
                child={item as unknown as Child.Item}
                isSelected={children.some(({ id }) => id === item.id)}
                onPress={() =>
                  setChildren(
                    getNewArr({
                      entities: children,
                      entity: item as unknown as Child.Item,
                      key: 'id',
                    }),
                  )
                }
              />
            ) : (
              <FamilyCard
                onPress={() => setFamily(item)}
                onAdd={() => {}}
                family={transformFamily(item)}
              />
            )
          }
        />
      )}
      <Container gap="small" style={styles.footer}>
        {(family || selectedTag) && (
          <PrimaryButton onPress={onSubmit}>Save</PrimaryButton>
        )}
      </Container>
    </ActionSheetLayout>
  );
};
