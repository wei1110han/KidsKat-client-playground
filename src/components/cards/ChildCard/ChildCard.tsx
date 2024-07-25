import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import EditIcon from '@/assets/icons/edit.svg';
import CloseIcon from '@/assets/icons/close.svg';

import { Avatar, Typography } from '@/components/base';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { Child } from '@/bus/child';
import { getAge } from '@/helpers';

interface Props {
  child: Child.Item;
  onPressEdit?: () => void;
  onPressClose?: () => void;
}

export const ChildCard = ({ child, onPressEdit, onPressClose }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Avatar variation={child.avatar} size={40} type={child.type} />
      <View style={styles.content}>
        <Typography style={styles.text} type="subHeadline" numberOfLines={1}>
          {child.name}
        </Typography>

        <Typography style={styles.text} color="tertiary" type="footnote">
          {getAge(child.birthYear)} y.o
        </Typography>
      </View>
      {(onPressEdit || onPressClose) && (
        <IconButton onPress={onPressEdit || onPressClose} padding={4}>
          {onPressClose ? (
            <CloseIcon width={16} height={16} color={palette.text.hints} />
          ) : (
            <EditIcon color={palette.text.hints} />
          )}
        </IconButton>
      )}
    </View>
  );
};
