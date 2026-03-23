import { ModalProps, View } from 'react-native';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';
import { styles } from './styles';
import { ActionSheetLayout } from '@/components/layouts';
import { Container, Typography } from '@/components/base';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';

type ExcludedProps = 'transparent' | 'animationType' | 'onRequestClose';

interface Props extends Omit<ModalProps, ExcludedProps> {
  onClose: () => void;
  title: string;
  subTitle?: string;
  onSubmit?: () => void | Promise<void>;
  buttonTitle?: string;
  secondaryButtonTitle?: string;
  onSecondarySubmit?: () => void;
  Icon?: FC<SvgProps>;
  isLastInStack?: boolean;
}

export const ConfirmModal = ({
  onSubmit,
  subTitle,
  buttonTitle = 'Yes',
  secondaryButtonTitle,
  onSecondarySubmit,
  Icon,
  ...rest
}: Props) => {
  const onInternalSubmit = () => {
    onSubmit?.();
    rest.onClose();
  };

  const onInternalSecondarySubmit = () => {
    onSecondarySubmit?.();
    rest.onClose();
  };

  return (
    <ActionSheetLayout {...rest}>
      <Container gap="small" style={styles.content}>
        {Icon && (
          <View style={styles.iconWrapper}>
            <Icon width={40} height={40} />
          </View>
        )}

        {subTitle && (
          <Typography
            style={[
              styles.subTitle,
              !!secondaryButtonTitle && styles.subTitleCentered,
            ]}
            type="bodySmall">
            {subTitle}
          </Typography>
        )}

        {secondaryButtonTitle ? (
          <View style={styles.row}>
            <SecondaryButton
              wrapperStyle={styles.button}
              onPress={onInternalSubmit}>
              {buttonTitle}
            </SecondaryButton>
            <PrimaryButton
              wrapperStyle={styles.button}
              onPress={onInternalSecondarySubmit}>
              {secondaryButtonTitle}
            </PrimaryButton>
          </View>
        ) : (
          <PrimaryButton onPress={onInternalSubmit}>
            {buttonTitle}
          </PrimaryButton>
        )}
      </Container>
    </ActionSheetLayout>
  );
};
