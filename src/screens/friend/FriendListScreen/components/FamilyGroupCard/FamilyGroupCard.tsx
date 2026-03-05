import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Container, TagLabel, Typography } from '@/components/base';
import { IconButton } from '@/components/buttons';

import ChevronIcon from '@/assets/icons/chevron.svg';
import CloseIcon from '@/assets/icons/close.svg';

import palette from '@/themes/palettes/light.palette';
import { Group } from '@/bus/group';
import { OPACITY } from '@/constants';

interface Props {
  family: Group.OwnerFamily;
  onPress?: () => void;
  onPressClose?: () => void;
  isMe?: boolean;
  ownerId?: number | null;
}

export const FamilyGroupCard = ({
  family,
  onPress,
  ownerId,
  onPressClose,
  isMe,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={OPACITY.ACTIVE}
      disabled={!onPress}
      onPress={onPress}>
      <Container gap="small" style={styles.wrapper}>
        <View style={styles.content}>
          <Typography numberOfLines={1} type="subHeadlineSemiBold">
            {family.nickname}
          </Typography>
        </View>

        <View style={styles.labels}>
          {ownerId === family?.id && (
            <TagLabel backgroundColor={palette.colors.blue} textColor={'white'}>
              owner
            </TagLabel>
          )}
          {isMe && (
            <TagLabel
              backgroundColor={palette.colors.yellow}
              textColor={'white'}>
              me
            </TagLabel>
          )}
        </View>

        {onPressClose ? (
          <IconButton onPress={onPressClose} padding={4}>
            <CloseIcon width={16} height={16} color={palette.text.hints} />
          </IconButton>
        ) : (
          <ChevronIcon color={palette.text.hints} />
        )}
      </Container>
    </TouchableOpacity>
  );
};
