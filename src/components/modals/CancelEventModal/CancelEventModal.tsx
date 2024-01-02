import { Container } from '@/components/base';
import { Input } from '@/components/inputs';
import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';
import { PrimaryButton } from '@/components/buttons';

import CheckMark from '@/assets/icons/check-mark.svg';
import { Event } from '@/bus/event';

interface Props {
  visible: boolean;
  onClose: () => void;
  onGlobalClose: () => void;

  id?: number;
  date?: string;
  type?: Event.Types;
}

export const CancelEventModal = ({
  onGlobalClose,
  onClose,
  visible,
  id,
  date,
  type,
}: Props) => {
  const { onSubmit, note, setNote } = useData({
    onClose,
    id,
    date,
    type,
    onGlobalClose,
  });

  return (
    <ActionSheetLayout
      visible={visible}
      onClose={onClose}
      title="Want to cancel?">
      <Container gap="small">
        <Input
          onChangeText={setNote}
          placeholder="Short note: winter storm:-("
          value={note}
        />

        <PrimaryButton
          onPress={onSubmit}
          rightIcon={props => <CheckMark {...props} width={15} height={15} />}>
          Cancel
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
