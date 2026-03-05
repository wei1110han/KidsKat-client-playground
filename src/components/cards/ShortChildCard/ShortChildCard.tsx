import { Child } from '@/bus/child';
import { Avatar, Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
import { getStyles } from './styles';
import NoteIcon from '@/assets/icons/note.svg';
import palette from '@/themes/palettes/light.palette';
import { NoteFromGuestModal } from '@/components/modals';
import { useState } from 'react';
import { OPACITY } from '@/constants';

interface Props {
  child: Child.Item & { guestNote?: string };
  isActive: boolean;
  withGuestNote?: boolean;
  onPress?: () => void;
  nameShown?: boolean;
  size?: number;
}

export const ShortChildCard = ({
  child,
  isActive,
  withGuestNote = false,
  onPress,
  nameShown = true,
  size = 44,
}: Props) => {
  const styles = getStyles(isActive);

  const [shouldShowNoteFromGuest, setShouldShowNoteFromGuest] = useState(false);

  return (
    <View>
      <TouchableOpacity
        style={styles.wrapper}
        activeOpacity={OPACITY.ACTIVE}
        disabled={!onPress}
        onPress={onPress}>
        <Avatar
          disabled={!isActive}
          height={size}
          width={size}
          type={child.type}
          variation={child.avatar}
        />
        {nameShown && (
          <Typography
            color={isActive ? 'default' : 'tertiary'}
            type="smallerCaption">
            {child.name}
          </Typography>
        )}
      </TouchableOpacity>

      {withGuestNote && child.guestNote && (
        <TouchableOpacity
          style={styles.guestNoteWrapper}
          activeOpacity={OPACITY.ACTIVE}
          onPress={() => setShouldShowNoteFromGuest(true)}>
          <NoteIcon color={palette.text.tertiary} />
        </TouchableOpacity>
      )}

      <NoteFromGuestModal
        visible={shouldShowNoteFromGuest}
        onClose={() => setShouldShowNoteFromGuest(false)}
        note={child.guestNote || ''}
        familyId={child.familyId}
      />
    </View>
  );
};
