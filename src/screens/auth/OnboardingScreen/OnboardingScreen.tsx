import { Container, Dots, PrimaryButton, Typography } from '@/components';
import { SafeAreaView, ScrollView, useWindowDimensions } from 'react-native';

import { useData } from './useData';

import ChevronIcon from '@/assets/icons/chevron.svg';
import { getStyles } from './styles';

import { Slide1 } from './slides/Slide1';
import { Slide2, Slide3, Slide4, Slide5, Slide6 } from './slides';

export const OnboardingScreen = () => {
  const { ref, onNext, setActive } = useData();

  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <SafeAreaView style={styles.wrapper}>
      <ScrollView
        ref={ref}
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(Math.round(nativeEvent.contentOffset.x / width))
        }
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        horizontal
        style={styles.scroll}>
        <Slide1 onPressNext={onNext} />
        <Slide2 onPressNext={onNext} />
        <Slide3 onPressNext={onNext} />
        <Slide4 onPressNext={onNext} />
        <Slide5 onPressNext={onNext} />
        <Slide6 onPressNext={onNext} />
      </ScrollView>
    </SafeAreaView>
  );
};
