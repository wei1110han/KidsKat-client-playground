import { Typography } from '@/components/base';
import { useEffect, useState } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import NoteIcon from '@/assets/icons/note.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

interface Props {
  note: string;
}

export const NoteAccordion = ({ note }: Props) => {
  const [isOpened, setIsOpened] = useState(false);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    setIsOpened(false);
    setLines(0);
  }, [note]);

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        onPress={() => setIsOpened(!isOpened)}
        activeOpacity={0.6}
        style={styles.header}>
        <NoteIcon color={palette.text.secondary} />
        {!isOpened && (
          <Typography style={styles.text} type="bodyLight" numberOfLines={1}>
            {note}
          </Typography>
        )}
        <View style={isOpened && { transform: [{ rotate: '180deg' }] }}>
          <ArrowIcon color={palette.text.secondary} />
        </View>
      </TouchableOpacity>

      {isOpened && (
        <Typography
          type="bodyLight"
          numberOfLines={isOpened || !lines ? undefined : 1}
          onTextLayout={({ nativeEvent: { lines: _lines } }) => {
            if (!lines) {
              setLines(_lines.length);
            }
          }}>
          {note}
        </Typography>
      )}
    </View>
  );
};
