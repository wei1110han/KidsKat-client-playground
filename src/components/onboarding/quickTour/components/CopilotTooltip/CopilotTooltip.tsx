import { Container, Typography } from '@/components/base';
import { SecondaryButton } from '@/components/buttons';
import { ContentCard } from '@/components/cards';
import { useMemo } from 'react';
import { View } from 'react-native';
import { TooltipProps, useCopilot } from 'react-native-copilot';
import ArrowIconRight from '../../assets/quick-tour-arrow-right.svg';
import ArrowIconLeft from '../../assets/quick-tour-arrow-left.svg';
import ArrowIconDown from '../../assets/quick-tour-arrow-down.svg';
import { COPILOT_STEPS } from '../../types';
import { styles as tooltipStyles } from './styles';
import { useCopilotStep } from '../../hooks/useCopilotStep';

export const CopilotTooltip = ({}: TooltipProps) => {
  const { goToNext, stop, isLastStep, currentStep } = useCopilot();
  const stepName = currentStep?.name as COPILOT_STEPS;
  const { text, buttonText, styles } = useCopilotStep(stepName);

  const buttons = useMemo(
    () => [
      <SecondaryButton onPress={isLastStep ? stop : goToNext}>
        <Typography type="jakartaSemibold">{buttonText}</Typography>
      </SecondaryButton>,
    ],
    [stepName, isLastStep, goToNext, stop],
  );

  const IconComponent = useMemo(() => {
    if (stepName === COPILOT_STEPS.PROFILE) {
      return ArrowIconRight;
    }

    if (stepName === COPILOT_STEPS.MENU) {
      return ArrowIconLeft;
    }

    if (stepName === COPILOT_STEPS.INVITES) {
      return ArrowIconDown;
    }

    return null;
  }, [stepName]);

  const ArrowContainer = useMemo(() => {
    return IconComponent ? (
      <View style={[tooltipStyles.arrowContainer, styles.arrowContainer]}>
        <IconComponent style={styles.arrowIcon} />
      </View>
    ) : null;
  }, [stepName]);

  return (
    <Container gap="xLarge">
      {stepName !== COPILOT_STEPS.INVITES && ArrowContainer}
      <ContentCard alignment="horizontal" text={text} buttons={buttons} />
      {stepName === COPILOT_STEPS.INVITES && ArrowContainer}
    </Container>
  );
};
