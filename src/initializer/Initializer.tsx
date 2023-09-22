import React, { FC, ReactNode } from 'react';
import { useData } from './useData';

type TProps = {
  children: ReactNode;
};

export const Initializer: FC<TProps> = ({ children }) => {
  const { initialized } = useData();

  if (!initialized) {
    return null;
  }

  return <>{children}</>;
};
