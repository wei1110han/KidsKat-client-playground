import {useEffect, useState} from 'react';
import {Keyboard} from 'react-native';

export const useKeyboard = () => {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    Keyboard.addListener('keyboardWillShow', () => {
      setIsOpened(true);
    });

    Keyboard.addListener('keyboardWillHide', () => {
      setIsOpened(false);
    });
    return () => {
      Keyboard.removeAllListeners('keyboardDidShow');
      Keyboard.removeAllListeners('keyboardWillHide');
    };
  }, []);

  return isOpened;
};
