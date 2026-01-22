import { KeyboardContext } from './context';
import { PropsWithChildren, useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';
import { KEYBOARD_EVENTS } from './constants';

const useKeyboardHeight = (platforms: string[] = ['ios', 'android']) => {
  const [keyboardHeight, setKeyboardHeight] = useState<number>(0);
  useEffect(() => {
    if (isEventRequired(platforms)) {
      let keyboardShowEvent = Keyboard.addListener(
        KEYBOARD_EVENTS.show,
        keyboardDidShow,
      );
      let keyboardHideEvent = Keyboard.addListener(
        KEYBOARD_EVENTS.hide,
        keyboardDidHide,
      );

      // cleanup function
      return () => {
        keyboardShowEvent.remove();
        keyboardHideEvent.remove();
      };
    } else {
      return () => {};
    }
  }, []);

  const isEventRequired = (platforms: any) => {
    try {
      return (
        platforms?.map((p: string) => p?.toLowerCase()).indexOf(Platform.OS) !==
          -1 || !platforms
      );
    } catch (ex: any) {}

    return false;
  };

  const keyboardDidShow = (frames: any) => {
    setKeyboardHeight(frames.endCoordinates.height);
  };

  const keyboardDidHide = () => {
    setKeyboardHeight(0);
  };

  return keyboardHeight;
};

export const KeyboardContextProvider = ({ children }: PropsWithChildren) => {
  const height = useKeyboardHeight();

  return (
    <KeyboardContext.Provider value={{ isOpened: false, height }}>
      {children}
    </KeyboardContext.Provider>
  );
};
