import { Typography } from '@/components/base';
import { useEffect, useState } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

interface Props {
  children: string;
}

export const NoteAccordion = ({ children }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    setIsOpened(false);
  }, [children]);

  return (
    <View style={styles.wrapper}>
      {isOpened && (
        <TouchableOpacity
          onPress={() => setIsOpened(false)}
          activeOpacity={0.6}
          style={styles.header}>
          <Typography type="subHeadlineSemiBold">Note from host</Typography>

          <View style={{ transform: [{ rotate: '180deg' }] }}>
            <ArrowIcon color={palette.text.default} />
          </View>
        </TouchableOpacity>
      )}

      <Pressable onPress={() => setIsOpened(true)}>
        <Typography type="bodyLight" numberOfLines={isOpened ? undefined : 1}>
          {children}
        </Typography>
      </Pressable>

      {/* <Animated.View
        style={{
          height: isOpened ? 'auto' : 0,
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
      </Animated.View> */}
    </View>
  );
};
