import { Container } from '@/components/base';
import { SecondaryButton } from '@/components/buttons';
import { ContentCard } from '@/components/cards';
import { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { useCopilot } from 'react-native-copilot';
import ArrowIcon from '@/assets/icons/quick-tour-arrow.svg';
import { CopilotSteps } from '../../types';
import { useCopilotStep } from '../../hooks/useCopilotStep';
import { useStatusBar } from '@/hooks';
import { StatusBarBackgroundColor } from '@/contexts';

export const CopilotTooltip = () => {
  const { setStatusBar } = useStatusBar();
  const { goToNext, stop, isLastStep, currentStep } = useCopilot();

  const stepName = currentStep?.name as CopilotSteps;
  const showArrowUp = stepName === CopilotSteps.TABS;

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
      <SecondaryButton
        onPress={isLastStep ? finishQuickTour : goToNext}
        typographyType="jakartaSemibold">
        {buttonText}
      </SecondaryButton>,
    ],
    [isLastStep, finishQuickTour, goToNext, buttonText],
  );

  const ArrowContainer = useMemo(
    () => (
      <View style={styles.arrowContainer}>
        <ArrowIcon style={styles.arrowIcon} />
      </View>
    ),
    [styles.arrowContainer, styles.arrowIcon],
  );

  return (
    <Container gap="xLarge">
      {showArrowUp && ArrowContainer}
      <ContentCard alignment="horizontal" text={text} buttons={buttons} />
      {!showArrowUp && ArrowContainer}
    </Container>
  );
};
