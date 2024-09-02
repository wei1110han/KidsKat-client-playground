import { KeyboardContext } from './context';
import { PropsWithChildren, useEffect, useState } from 'react';
import { Keyboard } from 'react-native';

export const KeyboardContextProvider = ({ children }: PropsWithChildren) => {
  const [isOpened, setIsOpened] = useState(false);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    Keyboard.addListener('keyboardWillShow', e => {
      setHeight(e.endCoordinates.height);

      setIsOpened(true);
    });

    Keyboard.addListener('keyboardWillHide', e => {
      setHeight(e.endCoordinates.height);

      setIsOpened(false);
    });

    return () => {
      Keyboard.removeAllListeners('keyboardDidShow');
      Keyboard.removeAllListeners('keyboardWillHide');
    };
  }, []);

  return (
    <KeyboardContext.Provider value={{ isOpened, height }}>
      {children}
    </KeyboardContext.Provider>
  );
};
