import { Child } from '@/bus/child';
import { ChildCard } from '@/components/cards';
import { ActionSheetLayout } from '@/components/layouts';
import { FlatList } from 'react-native';
import { styles } from './styles';

interface Args {
  kids: Child.Item[];

  visible: boolean;
  onClose: () => void;
}

export const EventHostsModal = ({ kids, ...rest }: Args) => {
  return (
    <ActionSheetLayout {...rest} title="Host`s kids">
      <FlatList
        style={styles.container}
        contentContainerStyle={styles.content}
        data={kids}
        renderItem={({ item }) => (
          <ChildCard child={item} onPressEdit={() => {}} />
        )}
        keyExtractor={({ id }) => `${id}`}
      />
    </ActionSheetLayout>
  );
};
