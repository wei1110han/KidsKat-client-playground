import { Event } from '@/bus/event';
import { Container } from '@/components/base';
import { ColouredButton, SecondaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';

import HouseHouseIcon from '@/assets/icons/events/open-house.svg';
import HeadingToIcon from '@/assets/icons/events/heading-to.svg';
import InviteIcon from '@/assets/icons/events/invite.svg';
import CopyFromIcon from '@/assets/icons/copy-from.svg';

import { styles } from './styles';

import { CopyFromModal } from './components';
import { useState } from 'react';

interface Props {
  visible: boolean;
  onClose: () => void;
  onNext: (type: Event.Types) => void;
}

export const TypePickerForm = ({ onNext, ...rest }: Props) => {
  const [isOpenedCopyFrom, setIsOpenedCopyFrom] = useState(false);

  return (
    <ActionSheetLayout {...rest} title="New event">
      <Container gap="small" style={styles.content}>
        <ColouredButton
          rightIcon={props => (
            <HouseHouseIcon {...props} height={24} width={24} />
          )}
          onPress={() => onNext('OPEN_HOUSE')}
          color="orange">
          Open house
        </ColouredButton>

        <ColouredButton
          rightIcon={props => (
            <HeadingToIcon {...props} height={24} width={24} />
          )}
          onPress={() => onNext('HEADING_TO')}
          color="yellow">
          Heading to
        </ColouredButton>

        <ColouredButton
          rightIcon={props => <InviteIcon {...props} height={24} width={24} />}
          onPress={() => onNext('INVITE')}
          color="blue">
          Invite
        </ColouredButton>

        <SecondaryButton
          rightIcon={CopyFromIcon}
          onPress={() => setIsOpenedCopyFrom(true)}>
          Copy existing
        </SecondaryButton>
      </Container>

      <CopyFromModal
        onClose={() => setIsOpenedCopyFrom(false)}
        onNext={() => {}}
        visible={isOpenedCopyFrom}
      />
    </ActionSheetLayout>
  );
};
