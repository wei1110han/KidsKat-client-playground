import React from 'react';
import { NavigationContainerRef, PartialState } from '@react-navigation/native';
import { Routes } from './Routes';

export const navigationRef = React.createRef<NavigationContainerRef<any>>();

export const getCurrentRoute = (): Routes | undefined => {
  if (navigationRef.current) {
    return navigationRef.current.getCurrentRoute()?.name as Routes | undefined;
  }
};
export const reset = (options: PartialState<any>) => {
  navigationRef.current?.reset(options);
};

export const navigate = (route: string) => {
  navigationRef.current?.navigate(route);
};
