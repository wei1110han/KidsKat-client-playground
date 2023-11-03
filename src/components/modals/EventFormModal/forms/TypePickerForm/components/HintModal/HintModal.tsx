import { ActionSheetLayout } from '@/components/layouts';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { SLIDES } from './constant';
import { Container, Dots, Typography } from '@/components/base';
import { EventCard } from '@/components/cards';
import { getStyles } from './styles';
import { useState } from 'react';

interface Args {
  visible: boolean;
  onClose: () => void;
}

export const HintModal = ({ onClose, visible }: Args) => {
  const [active, setActive] = useState(0);

  const { width } = useWindowDimensions();
  const styles = getStyles(width);

  return (
    <ActionSheetLayout
      title="Discover 3 event options"
      onClose={onClose}
      visible={visible}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onMomentumScrollEnd={({ nativeEvent }) =>
          setActive(Math.ceil(nativeEvent.contentOffset.x / width))
        }
        horizontal>
        {SLIDES.map(({ description, event, title }) => (
          <Container key={title} style={styles.content}>
            <Container key={title}>
              <Typography type="title">{title}</Typography>
              <Typography
                style={styles.description}
                color="tertiary"
                type="bodySmall">
                {description}
              </Typography>
            </Container>

            <EventCard event={event} />
          </Container>
        ))}
      </ScrollView>
      <View style={styles.dots}>
        <Dots count={3} active={active} />
      </View>
    </ActionSheetLayout>
  );
};
