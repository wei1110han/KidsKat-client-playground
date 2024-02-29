import {
  ActivityIndicator,
  Animated,
  Modal,
  StyleSheet,
  View,
} from 'react-native';
import SpinnerIcon from './assets/spinner.svg';
import { styles } from './styles';
import { useAnimation } from './useAnimation';
import { BlurView } from '@react-native-community/blur';
import palette from '@/themes/palettes/light.palette';
import { useDebounce } from '@/hooks';
import { memo } from 'react';

interface Props {
  visible?: boolean;
}

export const Loader = memo(({ visible = false }: Props) => {
  const { rotate } = useAnimation(visible);
  const _visible = useDebounce(visible);

  if (!_visible && !visible) {
    return;
  }

  return (
    <BlurView
      overlayColor={palette.background.overlay}
      blurAmount={2}
      style={[styles.content, StyleSheet.absoluteFillObject]}>
      <ActivityIndicator color={palette.text.tertiary} size="large" />
      {/* <Animated.View style={[styles.loader, { transform: [{ rotate }] }]}>
        <SpinnerIcon />
      </Animated.View> */}
    </BlurView>
  );
});
