import { Family } from '@/bus/family';
import { Animated, Pressable, ScrollView, View } from 'react-native';
import { useAnimation } from './useAnimation';
import palette from '@/themes/palettes/light.palette';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import { getStyles } from './styles';
import { TagLabel, Typography } from '@/components/base';

import { Child } from '@/bus/child';
import { ChildOptionCard } from '@/components/cards';
import { sortChildren } from '@/helpers';

interface Props {
  family: Family.Detail;
  maxHeight?: number;
  selected: Child.Item[];
  onPress: (value: Child.Item) => void;
  ownerId?: number | null;
}

export const FamilySelect = ({
  family,
  maxHeight,
  selected,
  onPress,
  ownerId,
}: Props) => {
  const { backgroundColor, height, isOpened, rotate, setIsOpened } =
    useAnimation({ length: family.kids.length, maxHeight });

  const styles = getStyles();

  return (
    <View>
      <Animated.View style={[styles.fieldWrapper, { backgroundColor }]}>
        <Pressable style={styles.field} onPress={() => setIsOpened(!isOpened)}>
          <View style={styles.content}>
            <Typography
              type="subHeadlineSemiBold"
              color={isOpened ? 'white' : 'default'}>
              {family.nickname}
            </Typography>
          </View>

          <View style={styles.labels}>
            {ownerId === family?.id && (
              <TagLabel
                backgroundColor={palette.colors.blue}
                textColor={'white'}>
                owner
              </TagLabel>
            )}
          </View>

          <Animated.View style={[styles.arrow, { transform: [{ rotate }] }]}>
            <ArrowIcon color={palette.text[isOpened ? 'white' : 'default']} />
          </Animated.View>
        </Pressable>
      </Animated.View>

      <Animated.View style={[styles.dropdown, { height }]}>
        <ScrollView nestedScrollEnabled>
          <View style={styles.options}>
            {sortChildren(family.kids).map(child => (
              <ChildOptionCard
                onPress={() => onPress(child)}
                isSelected={selected.some(({ id }) => id === child.id)}
                key={child.id}
                child={child}
              />
            ))}
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
};
