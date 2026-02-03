import { Typography } from '@/components/base';
import { useEffect, useState } from 'react';
import {
  NativeSyntheticEvent,
  TextLayoutEventData,
  TouchableOpacity,
  View,
} from 'react-native';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import NoteIcon from '@/assets/icons/note.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { OPACITY } from '@/constants';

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

  const hasMoreThanOneLine = lines > 1;
  const activeOpacity = hasMoreThanOneLine ? OPACITY.ACTIVE : OPACITY.NONE;

  const onTextLayout = (event: NativeSyntheticEvent<TextLayoutEventData>) => {
    const { lines } = event.nativeEvent;
    setLines(lines.length);
  };

  return (
    <View style={styles.wrapper}>
      <Typography
        style={[styles.text, styles.textMask]}
        onTextLayout={onTextLayout}>
        {note}
      </Typography>

      <TouchableOpacity
        onPress={() => hasMoreThanOneLine && setIsOpened(!isOpened)}
        activeOpacity={activeOpacity}
        style={styles.header}>
        <NoteIcon color={palette.text.secondary} />

        <View style={styles.text}>
          <Typography
            type="bodyLight"
            selectable={false}
            numberOfLines={isOpened ? undefined : 1}>
            {note}
          </Typography>
        </View>

        {hasMoreThanOneLine && (
          <View style={isOpened ? { transform: [{ rotate: '180deg' }] } : null}>
            <ArrowIcon color={palette.text.secondary} />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};
