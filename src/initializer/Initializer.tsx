import React, { FC, ReactNode } from 'react';
import { useData } from './useData';
import { View } from 'react-native';
import palette from '@/themes/palettes/light.palette';
import { useInitNotifications } from '@/services/notifications';

type TProps = {
  children: ReactNode;
};

export const Initializer: FC<TProps> = ({ children }) => {
  useInitNotifications();
  const { initialized } = useData();

  if (!initialized) {
    return <View style={{ backgroundColor: palette.background.default }} />;
  }

  return <>{children}</>;
};
