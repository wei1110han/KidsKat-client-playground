import { Event } from '@/bus/event';
import { Container, Dots, EventCard, EventHostsModal } from '@/components';
import { useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { Child } from '@/bus/child';

interface Props {
  events: Event.Item[];
}

export const Slider = ({ events }: Props) => {
  const [children, setChildren] = useState<Child.Item[] | null>(null);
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
            <EventCard
              onExpandHosts={() => setChildren(event.hostKids)}
              isNew
              event={event}
              isNotReacted={event.isNotReacted}
            />
          </Container>
        ))}
      </ScrollView>

      <Container gap="small">
        <Dots active={active} align="center" count={events.length} />
      </Container>

      <EventHostsModal
        visible={!!children}
        onClose={() => setChildren(null)}
        kids={children || []}
      />
    </View>
  );
};
