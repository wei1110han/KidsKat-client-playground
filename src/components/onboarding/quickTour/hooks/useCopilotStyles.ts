import { COPILOT_STEPS, CopilotStepStyles } from '../types';
import { stylesProfile, stylesMenu, stylesInvites } from '../styles';
import { useMemo } from 'react';

export const useCopilotStyles = (step: COPILOT_STEPS): CopilotStepStyles => {
  return useMemo(() => {
    if (step === COPILOT_STEPS.PROFILE) {
      return stylesProfile;
    }

    if (step === COPILOT_STEPS.INVITES) {
      return stylesInvites;
    }

    return stylesMenu;
  }, [step]);
};
