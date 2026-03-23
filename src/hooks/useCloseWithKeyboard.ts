import { useCallback } from 'react';
import { Keyboard } from 'react-native';
import { useKeyboardContext } from './context';

type Args = () => void;

export const useCloseWithKeyboard = (onClose: Args) => {
  const { isOpened } = useKeyboardContext();

  return useCallback(() => {
    if (isOpened) {
      const sub = Keyboard.addListener('keyboardDidHide', () => {
        sub.remove();
        onClose();
      });
      Keyboard.dismiss();
    } else {
      onClose();
    }
  }, [isOpened, onClose]);
};
