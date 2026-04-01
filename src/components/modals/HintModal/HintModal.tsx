import {
  ActionSheetLayout,
  EventTypeButton,
  Container,
  Dots,
  Typography,
} from '@/components';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';
import { getStyles } from './styles';
import { useCallback, useState } from 'react';
import { HINT_STEPS } from './constants';
import palette from '@/themes/palettes/light.palette';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const HintModal = ({ onClose, visible }: Props) => {
  const { width } = useWindowDimensions();
  const styles = getStyles(width);

  const [active, setActive] = useState(0);

  const onMomentumScrollEnd = useCallback(
    ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
      const activeIndex = Math.round(nativeEvent.contentOffset.x / width);
      setActive(activeIndex);
    },
    [width, setActive],
  );

  return (
    <ActionSheetLayout onClose={onClose} visible={visible}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onMomentumScrollEnd={onMomentumScrollEnd}
        horizontal>
        {HINT_STEPS.map((step, index) => (
          <Container key={index} style={styles.content}>
            <EventTypeButton type={step.eventType} style={styles.eventPic} />

            <View style={styles.col25}>
              <Typography type="headlineSmall">{step.description}</Typography>

              <View style={styles.col5}>
                {step.list.map(({ Icon, content }, outerIndex) => (
                  <View key={outerIndex} style={styles.row10}>
                    <Icon color={palette.text.default} width={20} height={20} />
                    <Typography style={styles.shrink}>
                      {content.map(({ type, value }, innerIndex) => (
                        <Typography key={innerIndex} type={type}>
                          {value}
                        </Typography>
                      ))}
                    </Typography>
                  </View>
                ))}
              </View>
            </View>
          </Container>
        ))}
      </ScrollView>
      <Dots align="center" style={styles.dots} count={4} active={active} />
    </ActionSheetLayout>
  );
};
