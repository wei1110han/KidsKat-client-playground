import { KeyboardContext } from './context';
import { PropsWithChildren, useEffect, useState } from 'react';
import { Keyboard } from 'react-native';

export const KeyboardContextProvider = ({ children }: PropsWithChildren) => {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    Keyboard.addListener('keyboardWillShow', () => {
      setIsOpened(true);
    });

    Keyboard.addListener('keyboardWillHide', () => {
      console.log('hide');

      setIsOpened(false);
    });

    return () => {
      Keyboard.removeAllListeners('keyboardDidShow');
      Keyboard.removeAllListeners('keyboardWillHide');
    };
  }, []);

  return (
    <KeyboardContext.Provider value={{ isOpened }}>
      {children}
    </KeyboardContext.Provider>
  );
};
