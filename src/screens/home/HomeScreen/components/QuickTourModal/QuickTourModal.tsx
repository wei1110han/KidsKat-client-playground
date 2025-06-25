import { Container, TertiaryButton, Typography } from '@/components';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { ContentCard } from '@/components/cards';
import { styles } from './styles';
import { BackdropModal } from '@/components/modals';

interface Props {
  visible: boolean;
  onStartTour: () => void;
  onSkipTour: () => void;
}

export const QuickTourModal = ({ visible, onStartTour, onSkipTour }: Props) => {
  const buttons = [
    <SecondaryButton onPress={onStartTour}>
      <Typography type="jakartaSemibold">Quick tour</Typography>
    </SecondaryButton>,
    <TertiaryButton onPress={onSkipTour}>
      <Typography type="hintMedium" color="tertiary">
        Skip
      </Typography>
    </TertiaryButton>,
  ];

  return (
    <BackdropModal visible={visible}>
      <Container gap="xLarge" style={styles.container}>
        <ContentCard text="Welcome to KidsKat!" buttons={buttons} withBorder />
      </Container>
    </BackdropModal>
  );
};
