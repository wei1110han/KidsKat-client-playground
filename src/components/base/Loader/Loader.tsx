import { Animated, Modal } from 'react-native';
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

  return (
    <Modal visible={visible} transparent>
      <BlurView
        overlayColor={palette.background.overlay}
        blurAmount={2}
        style={styles.content}>
        <Animated.View style={[styles.loader, { transform: [{ rotate }] }]}>
          <SpinnerIcon />
        </Animated.View>
      </BlurView>
    </Modal>
  );
};
