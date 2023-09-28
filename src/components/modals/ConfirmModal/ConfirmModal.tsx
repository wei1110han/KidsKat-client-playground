import palette from '@/themes/palettes/light.palette';
import { BlurView } from '@react-native-community/blur';
import { Modal, ModalProps, Pressable, View } from 'react-native';
import { styles } from './styles';
import { ActionSheetLayout } from '@/components/layouts';
import { Container } from '@/components/base';
import { SecondaryButton } from '@/components/buttons';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';

type ExcludedProps = 'transparent' | 'animationType' | 'onRequestClose';

interface Props extends ModalProps {
  onClose: () => void;
  title: string;
  onSubmit: () => void;
}

export const ConfirmModal = ({ onSubmit, ...rest }: Props) => {
  const onInternalSubmit = () => {
    onSubmit();
    rest.onClose();
  };
  return (
    <ActionSheetLayout {...rest}>
      <Container gap="small" style={styles.content}>
        <SecondaryButton
          onPress={onInternalSubmit}
          rightIcon={props => (
            <CheckMarkIcon {...props} height={16} width={16} />
          )}>
          Yes
        </SecondaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
