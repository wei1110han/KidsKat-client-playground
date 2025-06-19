import { type PropsWithChildren } from 'react';
import { CopilotProvider as CopilotRootProvider } from 'react-native-copilot';
import { copilotProviderProps } from './constants';

export const CopilotProvider = ({ children }: PropsWithChildren) => {
  return (
    <CopilotRootProvider {...copilotProviderProps}>
      {children}
    </CopilotRootProvider>
  );
};
