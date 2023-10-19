import { RefObject } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  VirtualizedList,
} from 'react-native';

export interface Day {
  date: string;
  isOutFromMonth?: boolean;
}
export interface DateObject {
  weeks: Day[][];
  date: string;
}

export interface UseScrollReturn {
  ref: RefObject<VirtualizedList<unknown>>;
  onMomentumScrollEnd: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
  dates: DateObject[];
}
