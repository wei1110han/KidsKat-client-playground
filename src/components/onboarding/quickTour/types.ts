import { type ViewStyle } from 'react-native';

export enum COPILOT_STEPS {
  PROFILE = 'Profile',
  MENU = 'Menu',
  INVITES = 'Invites',
}

export interface CopilotStepStyles {
  arrowContainer: ViewStyle;
  arrowIcon: ViewStyle;
}

export interface CopilotStepData {
  buttonText: string;
  text: string[];
}

export interface CopilotStep extends CopilotStepData {
  styles: CopilotStepStyles;
}
