import { Child } from '@/bus/child';
import { Avatar, Container, Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import palette from '@/themes/palettes/light.palette';
import { OPACITY } from '@/constants';

interface Props {
  child: Child.Item;
  onPress: () => void;
  isSelected: boolean;
}

export const ChildOptionCard = ({ child, isSelected, onPress }: Props) => {
  return (
    <Container gap="small">
      <TouchableOpacity
        onPress={onPress}
        style={styles.wrapper}
        activeOpacity={OPACITY.ACTIVE}>
        <Avatar
          variation={child.avatar}
          height={40}
          width={40}
          type={child.type}
        />
        <View style={styles.content}>
          <Typography type="subHeadlineSemiBold" style={{ lineHeight: 18 }}>
            {child.name}
          </Typography>
          <Typography
            color="tertiary"
            type="footnote"
            numberOfLines={1}
            style={{ lineHeight: 18 }}>
            {new Date().getFullYear() - child.birthYear} y.o.{' '}
            {child?.family?.nickname ? `- ${child?.family.nickname}` : ''}
          </Typography>
        </View>
        {isSelected && (
          <View style={styles.circle}>
            <CheckMarkIcon height={16} width={16} color={palette.text.white} />
          </View>
        )}
        {/* {isCanEdit && (
        <IconButton onPress={onPressEdit} padding={4}>
          <EditIcon color={palette.text.hints} />
        </IconButton>
      )} */}
      </TouchableOpacity>
    </Container>
  );
};
