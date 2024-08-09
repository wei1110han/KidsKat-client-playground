import React from 'react';
import { NavigationContainerRef, PartialState } from '@react-navigation/native';

export const navigationRef = React.createRef<NavigationContainerRef<any>>();

export const getCurrentRoute = () => {
  if (navigationRef.current) {
    return navigationRef.current.getCurrentRoute()?.name;
  }
};
export const reset = (options: PartialState<any>) => {
  navigationRef.current?.reset(options);
};

export const navigate = (route: string) => {
  navigationRef.current?.navigate(route);
};
