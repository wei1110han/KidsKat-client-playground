import { ModalProps } from 'react-native';
import { styles } from './styles';
import { ActionSheetLayout } from '@/components/layouts';
import { Container, Typography } from '@/components/base';
import { SecondaryButton } from '@/components/buttons';

type ExcludedProps = 'transparent' | 'animationType' | 'onRequestClose';

interface Props extends Omit<ModalProps, ExcludedProps> {
  onClose: () => void;
  title: string;
  subTitle?: string;
  onSubmit?: () => void;
  buttonTitle?: string;
}

export const ConfirmModal = ({
  onSubmit,
  subTitle,
  buttonTitle = 'Yes',
  ...rest
}: Props) => {
  const onInternalSubmit = () => {
    onSubmit?.();
    rest.onClose();
  };

  return (
    <ActionSheetLayout {...rest}>
      <Container gap="small" style={styles.content}>
        {subTitle && (
          <Typography style={styles.subTitle} type="bodySmall">
            {subTitle}
          </Typography>
        )}

        <SecondaryButton onPress={onInternalSubmit}>
          {buttonTitle}
        </SecondaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
