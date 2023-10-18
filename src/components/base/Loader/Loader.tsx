import { Animated, Modal, Pressable, View } from 'react-native';
import SpinnerIcon from './assets/spinner.svg';
import { styles } from './styles';
import { useAnimation } from './useAnimation';

interface Props {
  visible?: boolean;
}

export const Loader = ({ visible = false }: Props) => {
  const { rotate } = useAnimation();

  if (!visible) return;

  return (
    <>
      <View style={styles.overlay} />
      <View style={styles.pressable}>
        <Animated.View style={{ transform: [{ rotate }] }}>
          <SpinnerIcon />
        </Animated.View>
      </View>
    </>
  );
};
