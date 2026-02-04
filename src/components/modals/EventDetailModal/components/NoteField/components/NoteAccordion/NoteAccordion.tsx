import { Typography } from '@/components/base';
import { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import NoteIcon from '@/assets/icons/note.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { CHARACTER_LIMIT, OPACITY } from '@/constants';

interface Props {
  note: string;
}

export const NoteAccordion = ({ note }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    setIsOpened(false);
  }, [note]);

  const hasMoreThanOneLine = note.length > CHARACTER_LIMIT;
  const activeOpacity = hasMoreThanOneLine ? OPACITY.ACTIVE : OPACITY.NONE;

  return (
    <View style={styles.wrapper}>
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
