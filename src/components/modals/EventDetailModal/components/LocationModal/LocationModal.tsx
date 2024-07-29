import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';

interface Props {
  visible: boolean;
  onClose: () => void;

  children: string;
}

export const LocationModal = ({ children, ...rest }: Props) => {
  return (
    <ActionSheetLayout {...rest} title="Location">
      <Container gap="small">
        <Typography type="body">{children}</Typography>
      </Container>
    </ActionSheetLayout>
  );
};
