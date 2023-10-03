import {
  Container,
  Dots,
  EventCard,
  PrimaryButton,
  Typography,
} from '@/components';
import {
  SafeAreaView,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';
import { SLIDES } from './constant';
import { useData } from './useData';

import ChevronIcon from '@/assets/icons/chevron.svg';
import { getStyles } from './styles';

export const OnboardingScreen = () => {
  const { active, setActive, ref, onNext } = useData();

  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.title}>
        <Typography type="bodySmall" color="hints">
          Discover 3 event options
        </Typography>
      </Container>

      <ScrollView
        ref={ref}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        horizontal
        style={styles.scroll}>
        {SLIDES.map(({ description, event, title }) => (
          <Container gap="small" key={title} style={styles.slideWrapper}>
            <Typography style={styles.slideTitle} type="title">
              {title}
            </Typography>
            <Typography color="tertiary" type="bodySmall">
              {description}
            </Typography>

            <View style={styles.eventWrapper}>
              <EventCard event={event} />
            </View>
          </Container>
        ))}
      </ScrollView>
      <Container gap="small" style={styles.footer}>
        <Dots align="center" active={active} count={3} />
        <PrimaryButton onPress={onNext} rightIcon={ChevronIcon}>
          Next
        </PrimaryButton>
      </Container>
    </SafeAreaView>
  );
};
