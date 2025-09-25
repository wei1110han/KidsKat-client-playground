import { SecondaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';

import DuplicateIcon from '@/assets/icons/copy-from.svg';
import MessageIcon from '@/assets/icons/message.svg';
import { Container } from '@/components/base';
import { styles } from './styles';
import { useActionMiddleware } from '@/hooks';
import { useCallback } from 'react';

interface Props {
  visible: boolean;
  onClose: () => void;

  isMine: boolean;

  onDuplicate: () => void;
  onRemind: () => void;
}

export const EventActionsModal = ({
  isMine,
  onDuplicate,
  onRemind,
  ...rest
}: Props) => {
  const handler = useCallback(
    (callback: () => void) => () => {
      rest.onClose();
      callback();
    },
    [rest.onClose],
  );

  const duplicateHandler = useActionMiddleware(handler(onDuplicate));

  return (
    <ActionSheetLayout {...rest} title="">
      <Container style={styles.wrapper}>
        {isMine && (
          <>
            <SecondaryButton
              rightIcon={MessageIcon}
              onPress={handler(onRemind)}>
              Send a gentle reminder
            </SecondaryButton>
            <SecondaryButton
              rightIcon={DuplicateIcon}
              onPress={duplicateHandler}>
              Duplicate
            </SecondaryButton>
          </>
        )}
      </Container>
    </ActionSheetLayout>
  );
};
