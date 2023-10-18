import { Typography } from '@/components/base';
import { PropsWithChildren, useEffect } from 'react';
import { Animated, TouchableOpacity, View } from 'react-native';
import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useAnimation } from './useAnimation';

interface Props extends PropsWithChildren {}

export const NoteAccordion = ({ children }: Props) => {
  const { onToggle, rotate, animatedHeight, height, setHeight } =
    useAnimation();

  useEffect(() => {
    setHeight(undefined);
  }, [children]);

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        onPress={onToggle}
        activeOpacity={0.6}
        style={styles.header}>
        <Typography type="subHeadlineSemiBold">Note from host</Typography>
        <Animated.View style={{ transform: [{ rotate }] }}>
          <ArrowIcon color={palette.text.default} />
        </Animated.View>
      </TouchableOpacity>

      <Animated.View
        style={{
          height: height !== undefined ? animatedHeight : 'auto',
          overflow: 'hidden',
        }}>
        <Typography
          onLayout={({ nativeEvent }) => {
            if (height === undefined) {
              setHeight(nativeEvent.layout.height);
            }
          }}
          type="bodyLight">
          {children}
        </Typography>
      </Animated.View>
    </View>
  );
};
