import {
  Modal,
  ModalProps,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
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
import { useKeyboardContext } from '@/hooks';
import { KeyboardAvoidingView } from '@/components';
import { OPACITY } from '@/constants';

type Excluded = 'onRequestClose' | 'animationType' | 'transparent';

export interface Props extends Omit<ModalProps, Excluded> {
  onClose: () => void;
  title?: string | JSX.Element;

  titleColor?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;

  onTitlePress?: () => void;

  isLoading?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  isLastInStack?: boolean;
}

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
  contentStyle,
  ...rest
}: Props) => {
  const { bottom, top } = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { height: keyboardHeight } = useKeyboardContext();

  const styles = getStyles({ bottom, height, top, keyboardHeight });

  return (
    <Modal
      {...rest}
      onRequestClose={onClose}
      animationType="slide"
      transparent
      statusBarTranslucent>
      <BlurView
        style={styles.blur}
        overlayColor={palette.background.overlay}
        blurAmount={2}
      />

      <View style={styles.footer} />
      <View style={styles.safeAreaView}>
        <Loader visible={isLoading} />
        <KeyboardAvoidingView style={styles.avoiding}>
          <View style={[styles.content, contentStyle]}>
            <Container
              gap="small"
              style={[styles.header, !title && styles.additionalHeaderStyle]}>
              <TouchableOpacity
                style={styles.titleArea}
                activeOpacity={OPACITY.ACTIVE}
                onPress={onTitlePress}
                disabled={!onTitlePress}>
                <View style={styles.titleWrapper}>
                  {leftIcon}
                  {!!title &&
                    (typeof title === 'string' ? (
                      <Typography
                        type="smallTitle"
                        style={[
                          styles.title,
                          !!titleColor && { color: titleColor },
                        ]}>
                        {title}
                      </Typography>
                    ) : (
                      title
                    ))}
                  {rightIcon}
                </View>
              </TouchableOpacity>

              <IconButton onPress={onClose}>
                <CloseIcon width={16} height={16} color={palette.text.hints} />
              </IconButton>
            </Container>

            {children}
          </View>
        </KeyboardAvoidingView>
        {isLastInStack && <ToastLayout />}
      </View>
    </Modal>
  );
};
