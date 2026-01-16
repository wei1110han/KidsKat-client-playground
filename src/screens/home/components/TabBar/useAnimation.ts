import { useEffect, useRef } from 'react';
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { HomeScreenTabs } from '../../constants';
import { TAB_DIMENSIONS, TAB_ORDER } from './constants';

interface UseAnimationProps {
  activeTab: HomeScreenTabs;
}

export const useAnimation = ({ activeTab }: UseAnimationProps) => {
  const isFirstRender = useRef(true);

  const getTabIndex = (tab: HomeScreenTabs) => TAB_ORDER.indexOf(tab);
  const activeTabIndex = getTabIndex(activeTab);

  const translateX = useSharedValue(activeTabIndex * TAB_DIMENSIONS.width);

  useEffect(() => {
    const newIndex = getTabIndex(activeTab);

    if (isFirstRender.current) {
      translateX.value = newIndex * TAB_DIMENSIONS.width;
      isFirstRender.current = false;
    } else {
      translateX.value = withTiming(newIndex * TAB_DIMENSIONS.width, {
        duration: 350,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }
  }, [activeTab, translateX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return {
    animatedStyle,
  };
};
