import { useMemo } from 'react';
import { CopilotSteps, CopilotStep, CopilotStepData } from '../types';
import { COPILOT_STEPS_STYLES } from './constants';

export const useCopilotStep = (step?: CopilotSteps): CopilotStep => {
  const styles = COPILOT_STEPS_STYLES[step || CopilotSteps.MENU];

  const data = useMemo((): CopilotStepData => {
    if (step === CopilotSteps.TABS) {
      return {
        text: 'These tabs show your\nfriends’ availability, invites,\ncamps and activities.',
        buttonText: 'Got it',
      };
    }

    if (step === CopilotSteps.MENU) {
      return {
        text: 'Manage your profile,\nconnect with friends or\njoin a group. ',
        buttonText: 'Got it',
      };
    }

    if (step === CopilotSteps.INVITES) {
      return {
        text: 'Send playdate invites to\nfriends or by email.',
        buttonText: 'Got it',
      };
    }

    return {
      text: '',
      buttonText: '',
    };
  }, [step]);

  return useMemo(() => ({ ...data, styles }), [data, styles]);
};
