import { Child } from '@/bus/child';
import { Avatar, Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import palette from '@/themes/palettes/light.palette';
import { OPACITY } from '@/constants';

interface Props {
  person: {
    avatar?: {
      type: Child.Type;
      variant: number;
    };
    title: string;
  };
  isActive: boolean;
  onPress: () => void;
}

export const PersonCard = ({ person, isActive, onPress }: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={OPACITY.ACTIVE}
      style={styles.wrapper}>
      {person.avatar && (
        <View>
          <Avatar
            height={40}
            width={40}
            type={person.avatar.type}
            variation={person.avatar.variant}
          />
        </View>
      )}
      <Typography
        numberOfLines={1}
        style={styles.title}
        type="subHeadlineSemiBold">
        {person.title}
      </Typography>
      {isActive ? (
        <View style={[styles.circle, styles.activeCircle]}>
          <CheckMarkIcon color={palette.text.white} height={16} width={16} />
        </View>
      ) : (
        <View style={styles.circle} />
      )}
    </TouchableOpacity>
  );
};
