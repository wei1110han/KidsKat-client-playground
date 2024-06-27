import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { View } from 'react-native';
import { styles } from './styles';

interface Props {
  note: string;

  onClose: () => void;
  visible: boolean;
}

export const NoteModal = ({ note, ...rest }: Props) => {
  return (
    <ActionSheetLayout {...rest} title="Note from host">
      <Container>
        <View style={styles.wrapper}>
          <Typography type="bodyLight">{note}</Typography>
        </View>
      </Container>
    </ActionSheetLayout>
  );
};
