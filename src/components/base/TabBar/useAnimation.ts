import {
  LayoutChangeEvent,
  StyleProp,
  ViewStyle,
  Animated,
} from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { RNTabBarProps } from '@/types';
import { TIMEOUT } from './constants';

type AnimationProps = Pick<RNTabBarProps, 'navigationState'>;

type AnimationReturn = {
  animatedIndicatorStyle: StyleProp<ViewStyle>;
  handleTabsContainerLayout: (e: LayoutChangeEvent) => void;
  isAnimating: boolean;
};

export const useAnimation = ({
  navigationState,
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
  const translateX = useRef(new Animated.Value(0)).current;

  const handleTabsContainerLayout = (e: LayoutChangeEvent): void => {
    const { width } = e.nativeEvent.layout;

    setContainerWidth(width);
  };

  const tabCount = navigationState.routes.length;

  const tabWidth = containerWidth / tabCount;

  useEffect(() => {
    if (tabWidth === 0) return;

    Animated.spring(translateX, {
      toValue: navigationState.index * tabWidth,
      useNativeDriver: true,
      stiffness: 200,
      damping: 25,
    }).start();
  }, [navigationState.index, tabWidth, translateX]);

  const animatedIndicatorStyle = {
    width: tabWidth,
    transform: [{ translateX }],
  };

  return {
    animatedIndicatorStyle,
    handleTabsContainerLayout,
    isAnimating,
  };
};
