import { Event } from '@/bus/event';
import { Container } from '@/components/base';
import { ColouredButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';

import HouseHouseIcon from '@/assets/icons/events/open-house.svg';
import HeadingToIcon from '@/assets/icons/events/heading-to.svg';
import InviteIcon from '@/assets/icons/events/invite.svg';
import { styles } from './styles';
import { useSelector } from 'react-redux';
import { familySelectors } from '@/bus/family';

interface Props {
  visible: boolean;
  onClose: () => void;
  onNext: (type: Event.EventTypes) => void;
}

export const TypePickerForm = ({ onNext, ...rest }: Props) => {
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
      </Container>
    </ActionSheetLayout>
  );
};
