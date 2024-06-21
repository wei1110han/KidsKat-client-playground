import { Container, Dots, PrimaryButton, Typography } from '@/components';
import { SafeAreaView, ScrollView, useWindowDimensions } from 'react-native';

import { useData } from './useData';

import ChevronIcon from '@/assets/icons/chevron.svg';
import { getStyles } from './styles';

import { Slide1 } from './slides/Slide1';
import { Slide2, Slide3, Slide4, Slide5, Slide6 } from './slides';

export const OnboardingScreen = () => {
  const { active, ref, onNext, setActive } = useData();

  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <SafeAreaView style={styles.wrapper}>
      {/* <Container gap="small" style={styles.title}>
        <Container>
          <Typography type="bodySmall" color="hints">
            Discover 3 event options
          </Typography>
        </Container>
      </Container> */}

      <ScrollView
        ref={ref}
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(Math.round(nativeEvent.contentOffset.x / width))
        }
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        horizontal
        style={styles.scroll}>
        <Slide1 />
        <Slide2 />
        <Slide3 />
        <Slide4 />
        <Slide5 />
        <Slide6 />

        {/* {SLIDES.map(({ description, event, title }) => (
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
        ))} */}
      </ScrollView>
      <Container gap="small" style={styles.footer}>
        <PrimaryButton onPress={onNext} rightIcon={ChevronIcon}>
          Next
        </PrimaryButton>
      </Container>
    </SafeAreaView>
  );
};
