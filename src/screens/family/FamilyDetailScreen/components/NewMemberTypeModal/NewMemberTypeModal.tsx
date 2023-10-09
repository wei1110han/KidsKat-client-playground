import { ActionSheetLayout, Container, SecondaryButton } from '@/components';

import PlusIcon from '@/assets/icons/plus.svg';
import { styles } from './styles';

interface Props {
  onClose: () => void;
  visible: boolean;

  onAddKid: () => void;
  onAddParent: () => void;
}

export const NewMemberTypeModal = ({
  onAddKid,
  onAddParent,
  ...rest
}: Props) => {
  const onSelect = (callback: () => void) => () => {
    callback();
    rest.onClose();
  };

  return (
    <ActionSheetLayout {...rest} title="New member">
      <Container gap="small" style={styles.wrapper}>
        <SecondaryButton onPress={onSelect(onAddKid)} rightIcon={PlusIcon}>
          Add kid
        </SecondaryButton>
        <SecondaryButton onPress={onSelect(onAddParent)} rightIcon={PlusIcon}>
          Add parent
        </SecondaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
