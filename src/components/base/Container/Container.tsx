import { Animated, ViewProps } from 'react-native';
import { getStyles } from './styles';

type GapKeys = 'large' | 'small' | 'xLarge' | 'medium' | 'none';
type Gaps = {
  [key in GapKeys]: number;
};

interface Props extends ViewProps {
  gap?: GapKeys;
  isMargin?: boolean;
}

const GAPS: Gaps = {
  xLarge: 32,
  large: 24,
  medium: 20,
  small: 16,
  none: 0,
};

export const Container = ({
  gap: key = 'large',
  children,
  isMargin,
  ...rest
}: Props) => {
  const gap = GAPS[key];
  const styles = getStyles({ gap, isMargin });

  return (
    <Animated.View {...rest} style={[styles.wrapper, rest.style]}>
      {children}
    </Animated.View>
  );
};
