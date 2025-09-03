import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';

interface Props {
  onClose: () => void;
  visible: boolean;
}

export const NoteToHostInfoModal = (props: Props) => {
  return (
    <ActionSheetLayout {...props} title="Who can see my note?">
      <Container gap="small">
        <Typography type="headlineLower">
          Only the host can see your note.
        </Typography>
      </Container>
    </ActionSheetLayout>
  );
};
