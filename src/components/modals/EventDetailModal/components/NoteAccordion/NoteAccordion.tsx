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
  const [lines, setLines] = useState(0);

  useEffect(() => {
    setIsOpened(false);
    setLines(0);
  }, [children]);

  console.log(isOpened, lines);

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

      <Pressable onPress={() => lines > 1 && setIsOpened(true)}>
        <Typography
          type="bodyLight"
          numberOfLines={isOpened || !lines ? undefined : 1}
          onTextLayout={({ nativeEvent: { lines: _lines } }) => {
            if (!lines) {
              setLines(_lines.length);
            }
          }}>
          {children}
        </Typography>
      </Pressable>
    </View>
  );
};
