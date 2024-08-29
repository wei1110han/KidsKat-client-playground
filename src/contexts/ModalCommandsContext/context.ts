import { createContext } from 'react';
import { ModalCommandsContextValue } from './types';

export const ModalCommandsContext = createContext<ModalCommandsContextValue>({
  setShouldBeClosed: () => {},
  shouldBeClosed: false,
});
