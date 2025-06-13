import { COPILOT_STEPS, CopilotStepStyles } from '../types';
import { stylesProfile, stylesMenu, stylesInvites } from '../styles';

export const useCopilotStyles = (
  step: COPILOT_STEPS,
): CopilotStepStyles => {
  if (step === COPILOT_STEPS.PROFILE) {
    return stylesProfile;
  }

  if (step === COPILOT_STEPS.INVITES) {
    return stylesInvites;
  }

  if (step === COPILOT_STEPS.MENU) {
    return stylesMenu;
  }

  return {
    arrowContainer: {},
    arrowIcon: {},
  };
};
