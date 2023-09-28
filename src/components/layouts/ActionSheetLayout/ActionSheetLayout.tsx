import {
  KeyboardAvoidingView,
  Modal,
  ModalProps,
  Pressable,
  View,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Container, Typography, IconButton } from '@/components';
import CloseIcon from '@/assets/icons/close.svg';
import { BEHAVIOR } from '@/constants';

type Excluded = 'onRequestClose' | 'animationType' | 'transparent';

interface Props extends Omit<ModalProps, Excluded> {
  onClose: () => void;
  title: string;
}

export const ActionSheetLayout = ({
  children,
  onClose,
  title,
  ...rest
}: Props) => {
  const { bottom } = useSafeAreaInsets();

  const styles = getStyles({ bottom });

  return (
    <Modal {...rest} onRequestClose={onClose} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.avoiding} behavior={BEHAVIOR}>
        <BlurView
          style={styles.wrapper}
          overlayColor={palette.background.overlay}
          blurAmount={2}>
          <Pressable style={styles.overlay} onPress={onClose} />
          <View style={styles.content}>
            <Container gap="small" style={styles.header}>
              <Typography type="subTitle">{title}</Typography>
              <IconButton size={32} onPress={onClose}>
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
