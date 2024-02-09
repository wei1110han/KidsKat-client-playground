import { Container, Dots, Poll, PrimaryButton, Typography } from '@/components';
import {
  SafeAreaView,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';
import { POLL_OPTIONS, SLIDES } from './constant';
import { useData } from './useData';

import ChevronIcon from '@/assets/icons/chevron.svg';
import { getStyles } from './styles';
import { OnboardingCard } from './components';

export const OnboardingScreen = () => {
  const { active, ref, onNext, setActive } = useData();

  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.title}>
        <Container>
          <Typography type="bodySmall" color="hints">
            Discover 3 event options
          </Typography>
        </Container>
      </Container>

      <ScrollView
        ref={ref}
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(Math.round(nativeEvent.contentOffset.x / width))
        }
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        horizontal
        style={styles.scroll}>
        {SLIDES.map(({ description, event, title }) => (
          <Container gap="small" key={title} style={styles.slideWrapper}>
            <Container>
              <Typography style={styles.slideTitle} type="title">
                {title}
              </Typography>
              <Typography color="tertiary" type="bodySmall">
                {description}
              </Typography>
            </Container>

            <View style={styles.eventWrapper}>
              <OnboardingCard {...event} />
            </View>

            {event.type === 'INVITE' && <Poll items={POLL_OPTIONS} />}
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
