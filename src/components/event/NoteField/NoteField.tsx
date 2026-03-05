import { NoteModal, Typography, TypographyProps } from '@/components';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import NoteIcon from '@/assets/icons/note.svg';

import palette from '@/themes/palettes/light.palette';
import { NoteAccordion } from './components';
import { useModalState } from '@/hooks';
import { OPACITY } from '@/constants';

interface Props {
  note: string;
  type?: TypographyProps['type'];
}

export const NoteField = ({ note, type = 'bodyLight' }: Props) => {
  const [isOpened, setIsOpened] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  return (
    <View style={styles.wrapper}>
      {!!note &&
        (note.length < 150 ? (
          <NoteAccordion note={note} type={type} />
        ) : (
          <TouchableOpacity
            disabled={note.length <= 150}
            onPress={() => setIsOpened(true)}
            style={styles.noteWrapper}
            activeOpacity={OPACITY.ACTIVE}>
            <NoteIcon color={palette.text.tertiary} />
            <Typography
              style={styles.note}
              numberOfLines={1}
              ellipsizeMode="tail"
              type={type}>
              {note}
            </Typography>
          </TouchableOpacity>
        ))}

      <NoteModal
        note={note}
        onClose={() => setIsOpened(false)}
        visible={isOpened}
      />
    </View>
  );
};
