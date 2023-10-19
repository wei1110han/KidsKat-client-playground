import { useEffect, useRef, useState } from 'react';
import { getDates } from '../helpers';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  VirtualizedList,
  useWindowDimensions,
} from 'react-native';

export const useScroll = () => {
  const [dates, setDates] = useState(getDates());
  const { width } = useWindowDimensions();

  const ref = useRef<VirtualizedList<unknown>>(null);

  const onMomentumScrollEnd = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = nativeEvent.contentOffset.x / width;
    setDates(prev => (prev[index] ? getDates(new Date(prev[index])) : prev));
  };

  useEffect(() => {
    ref.current?.scrollToOffset({ offset: width, animated: false });
  }, [dates]);

  return { ref, onMomentumScrollEnd, dates };
};
