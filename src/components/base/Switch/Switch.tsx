import { Animated, Pressable, PressableProps, View } from 'react-native';
import { useAnimation } from './useAnimation';
import { styles } from './styles';

interface Props extends Omit<PressableProps, 'onPress'> {
  value: boolean;
  onChange: (value: boolean) => void;
}

export const Switch = ({ value, onChange, ...rest }: Props) => {
  const { backgroundColor, translateX } = useAnimation(value);

  return (
    <Pressable {...rest} onPress={() => onChange(!value)}>
      <Animated.View style={[styles.wrapper, { backgroundColor }]}>
        <Animated.View
          style={[styles.circle, { transform: [{ translateX }] }]}
        />
      </Animated.View>
    </Pressable>
  );
};
