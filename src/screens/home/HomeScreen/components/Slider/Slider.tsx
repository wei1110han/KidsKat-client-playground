import { Event } from '@/bus/event';
import { Container, Dots, EventCard } from '@/components';
import { useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';

interface Props {
  events: Event.Item[];
}

export const Slider = ({ events }: Props) => {
  const [active, setActive] = useState(0);

  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <View style={styles.wrapper}>
      <ScrollView
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(nativeEvent.contentOffset.x / width)
        }
        pagingEnabled
        horizontal
        showsHorizontalScrollIndicator={false}>
        {events.map(event => (
          <Container gap="small" style={styles.slide}>
            <EventCard isNew event={event} />
          </Container>
        ))}
      </ScrollView>

      <Container gap="small">
        <Dots active={active} align="center" count={events.length} />
      </Container>
    </View>
  );
};
