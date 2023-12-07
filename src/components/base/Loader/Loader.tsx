import { Animated, Modal, StyleSheet, View } from 'react-native';
import SpinnerIcon from './assets/spinner.svg';
import { styles } from './styles';
import { useAnimation } from './useAnimation';
import { BlurView } from '@react-native-community/blur';
import palette from '@/themes/palettes/light.palette';

interface Props {
  visible?: boolean;
}

export const Loader = ({ visible = false }: Props) => {
  const { rotate } = useAnimation();

  if (!visible) return;

  return (
    <BlurView
      overlayColor={palette.background.overlay}
      blurAmount={2}
      style={[styles.content, StyleSheet.absoluteFillObject]}>
      <Animated.View style={[styles.loader, { transform: [{ rotate }] }]}>
        <SpinnerIcon />
      </Animated.View>
    </BlurView>
  );
};
