import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { styles } from './styles';

import EditIcon from '@/assets/icons/edit.svg';
import CloseIcon from '@/assets/icons/close.svg';
import ChevronIcon from '@/assets/icons/chevron.svg';

import { Avatar, Tag, Typography } from '@/components/base';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { Child } from '@/bus/child';
import { getAge } from '@/helpers';
import { OPACITY } from '@/constants';

interface Props {
  child: Child.Item;

  onPress?: () => void;
  onPressEdit?: () => void;
  onPressClose?: () => void;

  withTags?: boolean;

  isGoNext?: boolean;

  wrapperStyle?: ViewStyle;
}

export const ChildCard = ({
  child,
  onPressEdit,
  onPressClose,
  onPress,
  withTags,
  isGoNext,
  wrapperStyle,
}: Props) => {
  return (
    <View style={wrapperStyle}>
      <TouchableOpacity
        activeOpacity={OPACITY.ACTIVE}
        onPress={onPress}
        disabled={!onPress}>
        <View style={styles.wrapper}>
          <Avatar
            variation={child.avatar}
            height={40}
            width={40}
            type={child.type}
          />
          <View style={styles.content}>
            <Typography
              type="subHeadline"
              numberOfLines={1}
              style={{ lineHeight: 18 }}>
              {child.name}
            </Typography>

            <Typography
              color="tertiary"
              type="footnote"
              numberOfLines={1}
              style={{ lineHeight: 18 }}>
              {getAge(child.birthYear)} y.o{' '}
              {child?.family?.nickname ? `- ${child?.family.nickname}` : ''}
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
          {isGoNext && <ChevronIcon color={palette.text.hints} />}
        </View>
      </TouchableOpacity>

      {withTags && (
        <View style={styles.tags}>
          {child.tags?.map((tag) => (
            <Tag
              isSmallText
              style={styles.tag}
              pressable={false}
              onPress={() => {}}
              key={tag.id}>
              {tag.title}
            </Tag>
          ))}
        </View>
      )}
    </View>
  );
};
