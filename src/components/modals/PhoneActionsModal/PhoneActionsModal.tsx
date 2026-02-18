import {
  ActionSheetLayout,
  ActionSheetLayoutProps,
  Container,
  SecondaryButton,
} from '@/components';
import { styles } from './styles';
import { useData } from './useData';
import { ACTIONS } from './constants';
import { formattedPhoneNumber } from '@/helpers';

interface Props extends ActionSheetLayoutProps {
  phone: string;
}

export const PhoneActionsModal = ({ phone, onClose, ...props }: Props) => {
  const { actionHandlers } = useData({ phone, onClose });

  return (
    <ActionSheetLayout
      isLastInStack
      title={formattedPhoneNumber(phone)}
      onClose={onClose}
      {...props}>
      <Container gap="small" style={styles.container}>
        {ACTIONS.map(({ name, label, icon }) => (
          <SecondaryButton
            key={name}
            onPress={actionHandlers[name]}
            rightIcon={icon}>
            {label}
          </SecondaryButton>
        ))}
      </Container>
    </ActionSheetLayout>
  );
};
