import palette from '@/themes/palettes/light.palette';
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import {
  Animated,
  StatusBar,
  useAnimatedValue,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Args {
  length: number;
  maxHeight?: number;
}

const MULTIPLAYER = 66;

export const useAnimation = ({ length, maxHeight }: Args) => {
  const [isOpened, setIsOpened] = useState(false);
  const animation = useAnimatedValue(0);
  const { bottom, top } = useSafeAreaInsets();

  const { height: _height } = useWindowDimensions();

  const maxHeightInternal = useMemo(() => {
    const height =
      maxHeight ?? _height - bottom - top - (StatusBar.currentHeight || 0) - 80;
    let _length = length;

    while (_length * MULTIPLAYER > height) {
      _length -= 1;
    }

    return _length * MULTIPLAYER;
  }, [length, bottom, top]);

  useEffect(() => {
    Animated.timing(animation, {
      toValue: !isOpened ? 0 : 1,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [isOpened]);

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const height = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, maxHeightInternal],
  });

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [palette.background.default, palette.colors.black],
  });

  return { isOpened, setIsOpened, rotate, height, backgroundColor };
};
