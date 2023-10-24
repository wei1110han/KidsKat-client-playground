import { RefObject, useEffect, useRef, useState } from 'react';
import { getDates } from './helpers';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  VirtualizedList,
  useWindowDimensions,
} from 'react-native';
import { UseScrollReturn } from './types';

const isShouldScrollToDefault = true;

export const useScroll = (
  isShouldScrollTo: boolean = isShouldScrollToDefault,
): UseScrollReturn => {
  const [dates, setDates] = useState(getDates());
  const { width } = useWindowDimensions();

  const ref = useRef<VirtualizedList<unknown>>(null);

  const onMomentumScrollEnd = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = nativeEvent.contentOffset.x / width;
    setDates(prev =>
      prev[index] ? getDates(new Date(prev[index]?.date)) : prev,
    );
  };

  useEffect(() => {
    if (isShouldScrollTo) {
      ref.current?.scrollToOffset({ offset: width, animated: false });
    }
  }, [dates, isShouldScrollTo]);

  return { ref, onMomentumScrollEnd, dates };
};
