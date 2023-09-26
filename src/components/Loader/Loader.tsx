import { Animated, View } from 'react-native';
import SpinnerIcon from './assets/spinner.svg';
import { styles } from './styles';
import { useAnimation } from './useAnimation';

export const Loader = () => {
  const { rotate } = useAnimation();

  return (
    <View style={styles.wrapper}>
      <Animated.View style={{ transform: [{ rotate }] }}>
        <SpinnerIcon />
      </Animated.View>
    </View>
  );
};
