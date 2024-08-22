import { NoteModal } from '@/components/modals/NoteModal';
import { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { styles } from './styles';

import NoteIcon from '@/assets/icons/note.svg';

import { Typography } from '@/components/base';
import palette from '@/themes/palettes/light.palette';
import { NoteAccordion } from './components';
import { useModalState } from '@/hooks';

interface Props {
  note: string;
}

export const NoteField = ({ note }: Props) => {
  const [isOpened, setIsOpened] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  return (
    <>
      {!!note &&
        (note.length < 150 ? (
          <NoteAccordion note={note} />
        ) : (
          <TouchableOpacity
            disabled={note.length <= 150}
            onPress={() => setIsOpened(true)}
            style={styles.noteWrapper}
            activeOpacity={0.6}>
            <NoteIcon color={palette.text.hints} />
            <Typography
              style={styles.note}
              numberOfLines={1}
              ellipsizeMode="tail"
              type="bodyLight">
              {note}
            </Typography>
          </TouchableOpacity>
        ))}

      <NoteModal
        note={note || ''}
        onClose={() => setIsOpened(false)}
        visible={isOpened}
      />
    </>
  );
};
