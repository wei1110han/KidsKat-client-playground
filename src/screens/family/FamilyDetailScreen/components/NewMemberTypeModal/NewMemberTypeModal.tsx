import { ActionSheetLayout, Container, SecondaryButton } from '@/components';

import PlusIcon from '@/assets/icons/plus.svg';
import { styles } from './styles';
import { useSelector } from 'react-redux';
import { familySelectors } from '@/bus/family';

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
  const family = useSelector(familySelectors.getMyDetail);

  const onSelect = (callback: () => void) => () => {
    callback();
    rest.onClose();
  };

  return (
    <ActionSheetLayout {...rest} title="">
      <Container gap="small" style={styles.wrapper}>
        {family && family?.parents.length < 11 && (
          <SecondaryButton onPress={onSelect(onAddKid)} rightIcon={PlusIcon}>
            Add kid
          </SecondaryButton>
        )}
        {family && family?.parents.length < 5 && (
          <SecondaryButton onPress={onSelect(onAddParent)} rightIcon={PlusIcon}>
            Add parent or planner
          </SecondaryButton>
        )}
      </Container>
    </ActionSheetLayout>
  );
};
