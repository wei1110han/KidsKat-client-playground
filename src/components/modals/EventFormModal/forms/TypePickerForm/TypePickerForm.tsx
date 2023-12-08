import { Event } from '@/bus/event';
import { Container } from '@/components/base';
import {
  ColouredButton,
  IconButton,
  SecondaryButton,
} from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';

import HouseHouseIcon from '@/assets/icons/events/open-house.svg';
import HeadingToIcon from '@/assets/icons/events/heading-to.svg';
import InviteIcon from '@/assets/icons/events/invite.svg';
import CopyFromIcon from '@/assets/icons/copy-from.svg';
import InfoIcon from '@/assets/icons/info.svg';

import { styles } from './styles';

import { useState } from 'react';
import { HintModal } from './components';

interface Props {
  visible: boolean;
  onClose: () => void;

  onNext: (type: Event.Types) => void;
  onOpenCopy: () => void;
}

export const TypePickerForm = ({ onNext, onOpenCopy, ...rest }: Props) => {
  const [isOpenedHints, setIsOpenedHints] = useState(false);

  return (
    <ActionSheetLayout
      {...rest}
      rightIcon={
        <IconButton padding={4} onPress={() => setIsOpenedHints(true)}>
          <InfoIcon />
        </IconButton>
      }
      title="New event">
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
            <HeadingToIcon {...props} height={32} width={32} />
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

        <SecondaryButton rightIcon={CopyFromIcon} onPress={onOpenCopy}>
          Copy existing
        </SecondaryButton>
      </Container>

      <HintModal
        visible={isOpenedHints}
        onClose={() => setIsOpenedHints(false)}
      />
    </ActionSheetLayout>
  );
};
