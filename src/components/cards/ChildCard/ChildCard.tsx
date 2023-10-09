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
}

export const ChildCard = ({ child, onPressEdit }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Avatar variation={child.avatar} size={40} type={child.type} />
      <View style={styles.content}>
        <Typography type="subHeadline">{child.name}</Typography>
        <Typography color="tertiary" type="footnote">
          {getAge(child.birthYear)} y.o
        </Typography>
      </View>
      <IconButton onPress={onPressEdit} padding={4}>
        <EditIcon color={palette.text.hints} />
      </IconButton>
    </View>
  );
};
