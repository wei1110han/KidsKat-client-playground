import { Container, ExtendedScrollView } from '@/components/base';
import { MultilineInput } from '@/components/inputs';
import { ActionSheetLayout } from '@/components/layouts';
import { styles } from './styles';
import { FlatList } from 'react-native';
import { ShortChildCard } from '@/components/cards';
import { useData } from './useData';

interface Props {
  visible: boolean;
  onClose: () => void;
  familyId?: number;
  note: string;
}

export const NoteFromGuestModal = ({ note, familyId, ...rest }: Props) => {
  const { kids } = useData({ familyId });

  return (
    <ActionSheetLayout {...rest} title="Note from guest">
      <Container gap="small">
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.listContainer}
          data={kids}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) => (
            <ShortChildCard isActive={item.isAccepted} child={item} />
          )}
        />
      </Container>
      <ExtendedScrollView scrollEnabled={false}>
        <Container gap="small">
          <MultilineInput
            editable={false}
            containerStyle={styles.inputContainer}
            style={styles.input}
            wrapperStyle={styles.inputWrapper}
            value={note}
            maxChars={500}
          />
        </Container>
      </ExtendedScrollView>
    </ActionSheetLayout>
  );
};
