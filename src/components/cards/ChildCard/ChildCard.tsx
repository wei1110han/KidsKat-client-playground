import { View } from 'react-native';
import { styles } from './styles';

import EditIcon from '@/assets/icons/edit.svg';
import { Avatar, Typography } from '@/components/base';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { Child } from '@/bus/child';
import { getAge } from '@/helpers';

interface Props {
  child: Child.Item;
  onPressEdit: () => void;
  isCanEdit?: boolean;
}

export const ChildCard = ({ child, onPressEdit, isCanEdit }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Avatar variation={child.avatar} size={40} type={child.type} />
      <View style={styles.content}>
        <Typography type="subHeadline" numberOfLines={1}>
          {child.name}
        </Typography>

        <Typography color="tertiary" type="footnote">
          {getAge(child.birthYear)} y.o
        </Typography>
      </View>
      {isCanEdit && (
        <IconButton onPress={onPressEdit} padding={4}>
          <EditIcon color={palette.text.hints} />
        </IconButton>
      )}
    </View>
  );
};
