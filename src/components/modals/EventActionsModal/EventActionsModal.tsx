import { SecondaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';

import DuplicateIcon from '@/assets/icons/copy-from.svg';
import CalendarIcon from '@/assets/icons/navigation/calendar.svg';
import ShareIcon from '@/assets/icons/share.svg';
import MessageIcon from '@/assets/icons/message.svg';
import { Container, Typography } from '@/components/base';
import { styles } from './styles';
import { View } from 'react-native';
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
        <SecondaryButton
          rightIcon={props => (
            <>
              <ShareIcon {...props} />
              <View style={styles.comingSoonWrapper}>
                <Typography type="tagLabel" color="white">
                  coming soon
                </Typography>
              </View>
            </>
          )}
          disabled
          onPress={() => {}}>
          Share
        </SecondaryButton>
        <SecondaryButton
          rightIcon={props => (
            <>
              <CalendarIcon {...props} />
              <View style={styles.comingSoonWrapper}>
                <Typography type="tagLabel" color="white">
                  coming soon
                </Typography>
              </View>
            </>
          )}
          disabled
          onPress={() => {}}>
          Add to Calendar
        </SecondaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
