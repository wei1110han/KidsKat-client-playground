import { Container, Typography } from '@/components/base';
import { SecondaryButton } from '@/components/buttons';
import { ContentCard } from '@/components/cards';
import { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { useCopilot } from 'react-native-copilot';
import ArrowIconRight from '@/assets/icons/quick-tour-arrow-right.svg';
import ArrowIconLeft from '@/assets/icons/quick-tour-arrow-left.svg';
import ArrowIconDown from '@/assets/icons/quick-tour-arrow-down.svg';
import { COPILOT_STEPS } from '../../types';
import { styles as tooltipStyles } from './styles';
import { useCopilotStep } from '../../hooks/useCopilotStep';
import { useStatusBar } from '@/hooks';
import { StatusBarBackgroundColor } from '@/contexts';

export const CopilotTooltip = () => {
  const { goToNext, stop, isLastStep, currentStep } = useCopilot();
  const { setStatusBar } = useStatusBar();
  const stepName = currentStep?.name as COPILOT_STEPS;
  const { text, buttonText, styles } = useCopilotStep(stepName);

  const finishQuickTour = useCallback(() => {
    stop();
    setStatusBar({
      backgroundColor: StatusBarBackgroundColor.Transparent,
      statusBarStyle: 'dark-content',
    });
  }, [stop, setStatusBar]);

  const buttons = useMemo(
    () => [
      <SecondaryButton onPress={isLastStep ? finishQuickTour : goToNext}>
        <Typography type="jakartaSemibold">{buttonText}</Typography>
      </SecondaryButton>,
    ],
    [stepName, isLastStep, goToNext, stop],
  );

  const ArrowContainer = useMemo(() => {
    let Icon;
    if (stepName === COPILOT_STEPS.PROFILE) {
      Icon = ArrowIconRight;
    } else if (stepName === COPILOT_STEPS.MENU) {
      Icon = ArrowIconLeft;
    } else {
      Icon = ArrowIconDown;
    }

    return (
      <View style={[tooltipStyles.arrowContainer, styles.arrowContainer]}>
        <Icon style={styles.arrowIcon} />
      </View>
    );
  }, [stepName, styles.arrowContainer, styles.arrowIcon]);

  return (
    <Container gap="xLarge">
      {stepName !== COPILOT_STEPS.INVITES && ArrowContainer}
      <ContentCard alignment="horizontal" text={text} buttons={buttons} />
      {stepName === COPILOT_STEPS.INVITES && ArrowContainer}
    </Container>
  );
};
