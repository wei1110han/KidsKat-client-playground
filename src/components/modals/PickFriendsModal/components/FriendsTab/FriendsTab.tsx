import { Child } from '@/bus/child';
import {
  Typography,
  ChildOptionCard,
  Groups,
  FamilySelect,
  Tags,
} from '@/components';
import { FC, useCallback } from 'react';
import { useWindowDimensions, View, FlatList } from 'react-native';
import { getStyles } from './styles';
import { EmptyFriends } from '../EmptyFriends';
import { useData } from './useData';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import { SelectedItemState } from '../../types';

interface Props {
  single?: boolean;
  withTags?: boolean;
  withGroups?: boolean;
  isInvite?: boolean;
  children: Child.Item[];
  setChildren: (children: Child.Item[]) => void;
  onSubmit: () => void;
  onSingleSubmit: (child: Child.Item) => void;
  setActiveIndex: (index: number) => void;
  selectedItem: SelectedItemState;
  setSelectedItem: (item: SelectedItemState) => void;
  savedEmails: string;
  items: any[];
  singleSelect?: boolean;
}

export const FriendsTab: FC<Props> = ({
  single,
  withTags,
  withGroups,
  isInvite,
  children,
  setChildren,
  onSubmit,
  onSingleSubmit,
  setActiveIndex,
  selectedItem,
  setSelectedItem,
  savedEmails,
  items,
  singleSelect,
}) => {
  const { height } = useWindowDimensions();

  const styles = getStyles({ height });

  const {
    tags,
    groups,
    ownerId,
    hasFriends,
    focusRef,
    onUnFocus,
    onSelectTag,
    onSelectItem,
    isGroupsSelected,
    isTagsSelected,
    isViewTags,
    isViewGroups,
  } = useData({
    selectedItem,
    single,
    setSelectedItem,
    onSingleSubmit,
    children,
    setChildren,
    withTags,
    withGroups,
    singleSelect,
  });

  const ListEmptyComponent = useCallback(
    () =>
      isGroupsSelected ? (
        <View style={styles.emptyGroupContainer}>
          <ExcitedFaceIcon />
          <Typography
            style={styles.emptyGroupText}
            type="hintMedium"
            color="secondary">
            No friends yet in this group.
          </Typography>
        </View>
      ) : (
        <EmptyFriends
          isSavedEmails={!!savedEmails}
          addGuest={() => setActiveIndex(1)}
          onSubmit={onSubmit}
          isInvite={isInvite}
        />
      ),
    [isGroupsSelected, isInvite, savedEmails, setActiveIndex, onSubmit],
  );

  return (
    <>
      {(isViewTags || isViewGroups) && (
        <View style={styles.itemsContent}>
          {isViewGroups && (
            <Groups
              isShownAllBtn={hasFriends}
              selected={selectedItem}
              groups={groups}
              onSelectGroup={onSelectTag('group')}
              onFocus={(focus) => (focusRef.current = focus)}
              containerStyle={styles.tagsContainer}
              size="small"
            />
          )}

          {hasFriends && isViewTags && (
            <Tags
              onSelectTag={onSelectTag('tag')}
              onUnFocus={onUnFocus}
              selected={selectedItem}
              containerStyle={styles.tagsContainer}
              tags={tags}
            />
          )}
        </View>
      )}

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContainer}
        data={items}
        keyExtractor={({ id }) => id.toString()}
        ListEmptyComponent={ListEmptyComponent}
        renderItem={({ item }) =>
          isTagsSelected ? (
            <View style={styles.containerRemover}>
              <ChildOptionCard
                isSelected={children.some(({ id }) => id === item.id)}
                onPress={() => onSelectItem(item)}
                child={item}
              />
            </View>
          ) : (
            <FamilySelect
              selected={children}
              onPress={(child) => onSelectItem(child)}
              family={item}
              ownerId={ownerId}
            />
          )
        }
      />
    </>
  );
};
