import { Typography, TypographyProps } from '@/components';
import { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import NoteIcon from '@/assets/icons/note.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { CHARACTER_LIMIT, OPACITY } from '@/constants';

interface Props {
  note: string;
  type?: TypographyProps['type'];
}

export const NoteAccordion = ({ note, type = 'bodyLight' }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    setIsOpened(false);
  }, [note]);

  const hasMoreThanOneLine = note.length > CHARACTER_LIMIT;
  const activeOpacity = hasMoreThanOneLine ? OPACITY.ACTIVE : OPACITY.NONE;

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        disabled={!hasMoreThanOneLine}
        onPress={() => setIsOpened(!isOpened)}
        activeOpacity={activeOpacity}
        style={[styles.header, isOpened && styles.headerExpanded]}>
        <View style={styles.iconWrapper}>
          <NoteIcon color={palette.text.tertiary} />
        </View>

        <View style={styles.text}>
          <Typography
            type={type}
            selectable={false}
            numberOfLines={isOpened ? undefined : 1}>
            {note}
          </Typography>
        </View>

        {hasMoreThanOneLine && (
          <View
            style={[
              styles.iconWrapper,
              isOpened ? { transform: [{ rotate: '180deg' }] } : null,
            ]}>
            <ArrowIcon color={palette.text.secondary} />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};
