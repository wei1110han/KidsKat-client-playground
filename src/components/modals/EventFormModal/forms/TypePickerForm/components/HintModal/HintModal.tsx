import { ActionSheetLayout } from '@/components/layouts';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { SLIDES } from './constant';
import { Container, Dots, Typography } from '@/components/base';
import { EventCard } from '@/components/cards';
import { getStyles } from './styles';
import { useState } from 'react';
import {
  EventsSlideOnboarding,
  HeadingToSlideOnboarding,
  InviteSlideOnboarding,
  OpenHouseSlideOnboarding,
} from '@/components/onboarding';

interface Args {
  visible: boolean;
  onClose: () => void;
}

export const HintModal = ({ onClose, visible }: Args) => {
  const [active, setActive] = useState(0);

  const { width } = useWindowDimensions();
  const styles = getStyles(width);

  return (
    <ActionSheetLayout title="" onClose={onClose} visible={visible}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(Math.ceil(nativeEvent.contentOffset.x / width))
        }
        horizontal>
        <Container style={[styles.slide, { width }]}>
          <EventsSlideOnboarding />
        </Container>
        <Container style={[styles.slide, { width }]}>
          <InviteSlideOnboarding />
        </Container>
        <Container style={[styles.slide, { width }]}>
          <HeadingToSlideOnboarding />
        </Container>
        <Container style={[styles.slide, { width }]}>
          <OpenHouseSlideOnboarding />
        </Container>
      </ScrollView>
      <View style={styles.dots}>
        <Dots count={4} active={active} />
      </View>
    </ActionSheetLayout>
  );
};
