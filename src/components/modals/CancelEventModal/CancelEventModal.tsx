import {
  Container,
  ExtendedScrollView,
  Input,
  ActionSheetLayout,
  PrimaryButton,
} from '@/components';
import { ConfirmModal } from '@/components';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';

import { useData } from './useData';

import { Event } from '@/bus/event';

interface Props {
  visible: boolean;
  onClose: () => void;
  onCloseParent: () => void;
  onGlobalClose: () => void;

  id?: number;
  date?: string;
  type?: Event.Types;
}

export const CancelEventModal = ({
  onGlobalClose,
  onCloseParent,
  onClose,
  visible,
  id,
  date,
  type,
}: Props) => {
  const { onPreCancel, pendingCancelData, onCancelNotifyChoice, onCancelNotifyDismiss, note, setNote } = useData({
    onClose,
    id,
    date,
    type,
    onGlobalClose,
    onCloseParent,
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
        <PrimaryButton onPress={onPreCancel}>Yes</PrimaryButton>
      </Container>

      <ConfirmModal
        visible={!!pendingCancelData}
        onClose={onCancelNotifyDismiss}
        onSubmit={() => onCancelNotifyChoice(true)}
        onSecondarySubmit={() => onCancelNotifyChoice(false)}
        title=""
        subTitle="Do you want to notify your friends?"
        buttonTitle="Yes"
        secondaryButtonTitle="No, share silently"
        Icon={ExcitedFaceIcon}
      />
    </ActionSheetLayout>
  );
};
