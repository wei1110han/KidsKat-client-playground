import {
  KeyboardAvoidingView,
  Modal,
  ModalProps,
  Pressable,
  View,
  useWindowDimensions,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Container, Typography, IconButton, Loader } from '@/components';
import CloseIcon from '@/assets/icons/close.svg';
import { BEHAVIOR } from '@/constants';
import { ReactNode } from 'react';
import { ToastLayout } from '@/layouts';

type Excluded = 'onRequestClose' | 'animationType' | 'transparent';

interface Props extends Omit<ModalProps, Excluded> {
  onClose: () => void;
  title: string;

  titleColor?: string;
  leftIcon?: ReactNode;
  isLoading?: boolean;
}

export const ActionSheetLayout = ({
  children,
  onClose,
  title,
  titleColor,
  leftIcon,
  isLoading = false,
  ...rest
}: Props) => {
  const { bottom } = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const styles = getStyles({ bottom, height });

  return (
    <Modal {...rest} onRequestClose={onClose} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.avoiding} behavior={BEHAVIOR}>
        <BlurView
          style={styles.wrapper}
          overlayColor={palette.background.overlay}
          blurAmount={2}>
          <ToastLayout />

          <Loader visible={isLoading} />

          <Pressable style={styles.overlay} onPress={onClose} />
          <View style={styles.content}>
            <Container gap="small" style={styles.header}>
              <View style={styles.titleWrapper}>
                {leftIcon}
                <Typography
                  type="smallTitle"
                  style={[styles.title, { color: titleColor }]}>
                  {title}
                </Typography>
              </View>
              <IconButton onPress={onClose}>
                <CloseIcon width={14} height={14} color={palette.text.hints} />
              </IconButton>
            </Container>
            {children}
          </View>
        </BlurView>
      </KeyboardAvoidingView>
    </Modal>
  );
};
