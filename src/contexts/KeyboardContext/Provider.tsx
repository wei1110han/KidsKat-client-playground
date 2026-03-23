import { KeyboardContext } from './context';
import { PropsWithChildren, useState } from 'react';
import { useKeyboardHandler } from 'react-native-keyboard-controller';
import { runOnJS } from 'react-native-reanimated';

export const KeyboardContextProvider = ({ children }: PropsWithChildren) => {
  const [height, setHeight] = useState(0);
  const [isOpened, setIsOpened] = useState(false);

  useKeyboardHandler({
    onMove: e => {
      'worklet';
      runOnJS(setHeight)(e.height);
    },
    onEnd: e => {
      'worklet';
      runOnJS(setHeight)(e.height);
      runOnJS(setIsOpened)(e.height > 0);
    },
  });

  return (
    <KeyboardContext.Provider value={{ isOpened, height }}>
      {children}
    </KeyboardContext.Provider>
  );
};
