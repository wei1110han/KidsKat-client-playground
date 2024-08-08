import { ModalProps } from 'react-native';
import { styles } from './styles';
import { ActionSheetLayout } from '@/components/layouts';
import { Container, Typography } from '@/components/base';
import { SecondaryButton } from '@/components/buttons';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';

type ExcludedProps = 'transparent' | 'animationType' | 'onRequestClose';

interface Props extends Omit<ModalProps, ExcludedProps> {
  onClose: () => void;
  title: string;
  subTitle?: string;
  onSubmit?: () => void;
  buttonTitle?: string;
  withoutCheckmark?: boolean;
}

export const ConfirmModal = ({
  onSubmit,
  subTitle,
  buttonTitle = 'Yes',
  withoutCheckmark,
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

        <SecondaryButton
          onPress={onInternalSubmit}
          rightIcon={
            withoutCheckmark
              ? undefined
              : props => <CheckMarkIcon {...props} height={16} width={16} />
          }>
          {buttonTitle}
        </SecondaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
