import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { styles } from './styles';
import { SecondaryButton } from '@/components/buttons';
import EditIcon from '@/assets/icons/edit.svg';
import ExcitedFace from '@/assets/icons/toast/excited-face.svg';
import { useCallback } from 'react';

interface Props {
  onClose: () => void;
  onEdit: () => void;
  visible: boolean;
}

export const RemindGuestsModal = ({ onEdit, ...rest }: Props) => {
  const handler = useCallback(
    (callback: () => void) => () => {
      rest.onClose();
      callback();
    },
    [rest.onClose],
  );
  return (
    <ActionSheetLayout {...rest} title="">
      <Container style={styles.wrapper}>
        <ExcitedFace />
        <Typography type="headlineLower" style={styles.text}>
          💡 Tip: Want to remind your guests?{'\n'}Just update the “Host Note” —
          they’ll be{'\n'}notified automatically!
        </Typography>
        <SecondaryButton
          rightIcon={EditIcon}
          onPress={handler(onEdit)}
          wrapperStyle={styles.button}>
          Edit host note
        </SecondaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
