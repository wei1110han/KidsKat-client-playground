import { User } from '@/bus/user';
import { Avatar, Typography } from '@/components/base';
import { View } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { IconButton } from '@/components/buttons';
import EditIcon from '@/assets/icons/edit.svg';

//TODO: Merge with child card

interface Props {
  onPressEdit: () => void;
  parent: User.Detail;
}

export const ParentCard = ({ onPressEdit, parent }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Avatar variation={1} size={40} type={'PARENT'} />
      <View style={styles.content}>
        <Typography type="subHeadline">{parent.name}</Typography>
      </View>
      <IconButton onPress={onPressEdit} padding={4}>
        <EditIcon color={palette.text.hints} />
      </IconButton>
    </View>
  );
};
