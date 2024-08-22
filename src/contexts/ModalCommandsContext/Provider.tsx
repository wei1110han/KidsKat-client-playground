import { FC, PropsWithChildren, useState } from 'react';
import React from 'react';

import { ModalCommandsContext } from './context';

export const ModalCommandsProvider: FC<PropsWithChildren> = ({ children }) => {
  const [shouldBeClosed, setShouldBeClosed] = useState(false);

  return (
    <ModalCommandsContext.Provider
      value={{ shouldBeClosed, setShouldBeClosed }}>
      {children}
    </ModalCommandsContext.Provider>
  );
};
