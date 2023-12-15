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
  isCanEdit: boolean;
}

export const ParentCard = ({ onPressEdit, parent, isCanEdit }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Avatar variation={1} size={40} type={'PARENT'} />
      <View style={styles.content}>
        <Typography type="subHeadline" numberOfLines={1}>
          {parent.name}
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
