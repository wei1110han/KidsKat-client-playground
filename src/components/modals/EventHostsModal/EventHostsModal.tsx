import { Child } from '@/bus/child';
import { ChildCard } from '@/components/cards';
import { ActionSheetLayout } from '@/components/layouts';
import { FlatList } from 'react-native';
import { styles } from './styles';

interface Args {
  kids: Child.Item[];

  visible: boolean;
  onClose: () => void;

  onPressOnChild?: (id: number) => void;
}

export const EventHostsModal = ({
  kids,
  onPressOnChild = () => {},
  ...rest
}: Args) => {
  return (
    <ActionSheetLayout {...rest} title="Hosts">
      <FlatList
        style={styles.container}
        contentContainerStyle={styles.content}
        data={kids}
        renderItem={({ item }) => (
          <ChildCard
            onPress={() => onPressOnChild(item.familyId || 0)}
            child={item}
          />
        )}
        keyExtractor={({ id }) => `${id}`}
      />
    </ActionSheetLayout>
  );
};
