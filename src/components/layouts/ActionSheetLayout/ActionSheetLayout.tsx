import {
  KeyboardAvoidingView,
  Modal,
  ModalProps,
  Platform,
  Pressable,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Container, Typography, Loader } from '../../base';
import { IconButton } from '../../buttons';
import CloseIcon from '@/assets/icons/close.svg';
import { ReactNode } from 'react';
import { ToastLayout } from '@/layouts';
import { BEHAVIOR } from '@/constants';
import { useKeyboardContext } from '@/hooks';

type Excluded = 'onRequestClose' | 'animationType' | 'transparent';

interface Props extends Omit<ModalProps, Excluded> {
  onClose: () => void;
  title: string;

  titleColor?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;

  onTitlePress?: () => void;

  isLoading?: boolean;

  isLastInStack?: boolean;
}

const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;

export const ActionSheetLayout = ({
  children,
  onClose,
  title,
  titleColor,
  leftIcon,
  isLoading = false,
  rightIcon,
  onTitlePress,
  isLastInStack = true,
  ...rest
}: Props) => {
  const { isOpened } = useKeyboardContext();

  const { bottom, top } = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const styles = getStyles({ bottom, height, top });

  return (
    <Modal {...rest} onRequestClose={onClose} animationType="slide" transparent>
      <BlurView
        style={styles.blur}
        overlayColor={palette.background.overlay}
        blurAmount={2}
      />

      <Loader visible={isLoading} />
      <Pressable style={styles.overlay} onPress={onClose} />

      <Wrapper behavior={BEHAVIOR} style={[styles.avoiding]}>
        <View
          style={[
            styles.content,
            isOpened && Platform.OS === 'ios' && { paddingBottom: 8 },
          ]}>
          <Container
            gap="small"
            style={[styles.header, !title && { paddingVertical: 12 }]}>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={onTitlePress}
              disabled={!onTitlePress}>
              <View style={styles.titleWrapper}>
                {leftIcon}
                {!!title && (
                  <Typography
                    type="smallTitle"
                    style={[
                      styles.title,
                      !!titleColor && { color: titleColor },
                    ]}>
                    {title}
                  </Typography>
                )}
                {rightIcon}
              </View>
            </TouchableOpacity>

            <IconButton onPress={onClose}>
              <CloseIcon width={14} height={14} color={palette.text.hints} />
            </IconButton>
          </Container>

          {children}
        </View>
      </Wrapper>

      {isLastInStack && <ToastLayout />}
    </Modal>
  );
};
