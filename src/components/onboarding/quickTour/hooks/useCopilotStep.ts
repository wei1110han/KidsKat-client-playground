import { useMemo } from 'react';
import { COPILOT_STEPS, CopilotStep, CopilotStepData } from '../types';
import { useCopilotStyles } from './useCopilotStyles';

export const useCopilotStep = (step?: COPILOT_STEPS): CopilotStep => {
  const styles = useCopilotStyles(step || COPILOT_STEPS.PROFILE);

  const data = useMemo((): CopilotStepData => {
    switch (step) {
      case COPILOT_STEPS.PROFILE:
        return {
          text: ['Connect with friends or ', 'join a group.'],
          buttonText: 'Got it',
        };
      case COPILOT_STEPS.INVITES:
        return {
          text: [
            'Send playdate invites to ',
            'connected friends or by ',
            'email.',
          ],
          buttonText: 'Got it',
        };
      case COPILOT_STEPS.MENU:
        return {
          text: ['Manage your profile and ', 'notifications.'],
          buttonText: 'All set',
        };
      default:
        return {
          text: [''],
          buttonText: '',
        };
    }
  }, [step]);

  return { ...data, styles };
};
