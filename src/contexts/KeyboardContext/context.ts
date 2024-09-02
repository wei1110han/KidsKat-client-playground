import { createContext } from 'react';
import { KeyboardContextValue } from './types';

export const KeyboardContext = createContext<KeyboardContextValue>({
  isOpened: false,
  height: 0,
});
