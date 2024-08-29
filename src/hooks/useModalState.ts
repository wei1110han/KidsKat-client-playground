import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useModalCommandsContext } from './useModalCommandsContext';

interface Args<T> {
  defaultValue: T;
  close: () => T;
}

export const useModalState = <T>({ close, defaultValue }: Args<T>) => {
  const { shouldBeClosed, setShouldBeClosed } = useModalCommandsContext();

  const [modalState, setModalState] = useState(defaultValue);

  useEffect(() => {
    if (shouldBeClosed) {
      setModalState(close());
      setShouldBeClosed(false);
    }
  }, [shouldBeClosed]);

  return [modalState, setModalState] as [T, Dispatch<SetStateAction<T>>];
};
