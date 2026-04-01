import { tabsStepStyles, inviteStepStyles, menuStepStyles } from '../styles';
import { CopilotSteps, CopilotStepStyles } from '../types';

export const COPILOT_STEPS_STYLES: Record<CopilotSteps, CopilotStepStyles> = {
  [CopilotSteps.TABS]: tabsStepStyles,
  [CopilotSteps.INVITES]: inviteStepStyles,
  [CopilotSteps.MENU]: menuStepStyles,
};
