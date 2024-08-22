import { Dispatch, SetStateAction } from 'react';

export type ModalCommandsContextValue = {
  shouldBeClosed: boolean;
  setShouldBeClosed: Dispatch<SetStateAction<boolean>>;
};
