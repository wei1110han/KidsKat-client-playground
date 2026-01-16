import { LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';
import { useEffect, useMemo, useState } from 'react';

import { TIMEOUT } from './constants';
import { RNTabBarProps } from '@/types';

type AnimationProps = Pick<RNTabBarProps, 'navigationState' | 'position'>;

type AnimationReturn = {
  animatedIndicatorStyle: StyleProp<ViewStyle>;
  handleTabsContainerLayout: (e: LayoutChangeEvent) => void;
  isAnimating: boolean;
};

export const useAnimation = ({
  navigationState,
  position,
}: AnimationProps): AnimationReturn => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(navigationState.index);

  useEffect(() => {
    if (navigationState.index !== currentIndex) {
      setIsAnimating(true);

      const timeout = setTimeout(() => {
        setIsAnimating(false);
        setCurrentIndex(navigationState.index);
      }, TIMEOUT);

      return () => clearTimeout(timeout);
    }
  }, [navigationState.index, currentIndex]);

  const [containerWidth, setContainerWidth] = useState(0);

  const handleTabsContainerLayout = (e: LayoutChangeEvent): void => {
    const { width } = e.nativeEvent.layout;

    setContainerWidth(width);
  };

  const tabCount = navigationState.routes.length;

  const tabWidth = containerWidth / tabCount;

  const inputRange = navigationState.routes.map((_, i) => i);

  const outputRange = navigationState.routes.map((_, i) => i * tabWidth);

  const translateX = useMemo(
    () =>
      position.interpolate({
        inputRange,
        outputRange,
      }),
    [inputRange, outputRange, position],
  );

  const animatedIndicatorStyle = useMemo(
    () => ({
      width: tabWidth,
      transform: [
        {
          translateX,
        },
      ],
    }),
    [tabWidth, translateX],
  );

  return {
    animatedIndicatorStyle,
    handleTabsContainerLayout,
    isAnimating,
  };
};
