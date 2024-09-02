import { Container, ExtendedScrollView } from '@/components/base';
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
      title="Cancel event?">
      <ExtendedScrollView scrollEnabled={false}>
        <Container gap="small" style={{ marginTop: 12 }}>
          <Input
            onChangeText={setNote}
            placeholder="Short note to guests"
            value={note}
          />
        </Container>
      </ExtendedScrollView>
      <Container gap="small">
        <PrimaryButton onPress={onSubmit}>Yes</PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
