import { Child } from '@/bus/child';
import { Avatar, Typography } from '@/components/base';
import { TouchableOpacity } from 'react-native';
import { getStyles } from './styles';

interface Props {
  child: Child.Item;
  isActive: boolean;
  onPress?: () => void;
}

export const ShortChildCard = ({ child, isActive, onPress }: Props) => {
  const styles = getStyles(isActive);

  return (
    <TouchableOpacity
      style={styles.wrapper}
      activeOpacity={0.8}
      disabled={!onPress}
      onPress={onPress}>
      <Avatar
        disabled={!isActive}
        size={38}
        type={child.type}
        variation={child.avatar}
      />
      <Typography
        color={isActive ? 'default' : 'tertiary'}
        type="smallerCaption">
        {child.name}
      </Typography>
    </TouchableOpacity>
  );
};
