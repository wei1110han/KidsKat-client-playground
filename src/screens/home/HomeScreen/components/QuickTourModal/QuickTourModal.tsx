import {
  Container,
  Typography,
  HintModal,
  SecondaryButton,
  ContentCard,
  BackdropModal,
} from '@/components';
import { styles } from './styles';
import { useModalState } from '@/hooks';
import { View } from 'react-native';
import { TOUR_OPTIONS } from './constants';
import { TourOption } from './components';

interface Props {
  visible: boolean;
  onStartTour: () => void;
}

export const QuickTourModal = ({ visible, onStartTour }: Props) => {
  const [isOpenedHints, setIsOpenedHints] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  const openHints = () => setIsOpenedHints(true);

  const closeHints = () => setIsOpenedHints(false);

  const buttons = [
    <SecondaryButton onPress={onStartTour} typographyType="jakartaSemibold">
      Got it!
    </SecondaryButton>,
    <Typography
      type="headlineLower"
      color="hints"
      onPress={openHints}
      style={styles.hint}>
      Learn more
    </Typography>,
  ];

  return (
    <BackdropModal visible={visible}>
      <Container gap="xLarge" style={styles.wrapper}>
        <ContentCard
          text="Welcome to KidsKat!"
          buttons={buttons}
          style={styles.card}>
          <View style={styles.content}>
            <Typography type="subHeadline" style={styles.title}>
              Here, you can:
            </Typography>
            {TOUR_OPTIONS.map((option, index) => (
              <TourOption key={index} {...option} />
            ))}
          </View>
        </ContentCard>
      </Container>

      <HintModal visible={isOpenedHints} onClose={closeHints} />
    </BackdropModal>
  );
};
