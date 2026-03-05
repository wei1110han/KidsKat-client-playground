import { useSelector } from 'react-redux';
import { useCallback, useMemo, useRef } from 'react';

import { friendSelectors } from '@/bus/friend';
import { tagSelectors } from '@/bus/tag';
import { groupSelectors } from '@/bus/group';
import { SelectedItemState } from '../../types';
import { FIRST_INDEX, TIMEOUT } from './constants';
import { getNewArr } from '@/helpers';
import { Child } from '@/bus/child';

interface Args {
  selectedItem: SelectedItemState;
  single?: boolean;
  setSelectedItem: (item: SelectedItemState) => void;
  onSingleSubmit: (item: Child.Item) => void;
  children: Child.Item[];
  setChildren: (item: Child.Item[]) => void;
  withTags?: boolean;
  withGroups?: boolean;
  singleSelect?: boolean;
}

export const useData = ({
  selectedItem,
  single,
  setSelectedItem,
  onSingleSubmit,
  children,
  setChildren,
  withTags,
  withGroups,
  singleSelect,
}: Args) => {
  const tags = useSelector(tagSelectors.getItems);
  const fullItems = useSelector(friendSelectors.getFullItems);
  const groups = useSelector(groupSelectors.getItems);

  const focusRef = useRef<((index: number) => void) | null>(null);

  const isGroupsSelected = selectedItem?.type === 'group';

  const isTagsSelected = selectedItem?.type === 'tag';

  const hasFriends = !!fullItems?.length;

  const ownerId = useMemo(() => {
    if (isGroupsSelected) {
      return groups.find(({ id }) => id === selectedItem.id)?.ownerFamily.id;
    }
    return null;
  }, [groups, selectedItem]);

  const onUnFocus = () =>
    setTimeout(() => focusRef.current?.(FIRST_INDEX), TIMEOUT);

  const onSelectTag = (type: 'group' | 'tag') => (item: SelectedItemState) =>
    setSelectedItem(item ? { id: item.id, type } : null);

  const onSelectItem = useCallback(
    (item: Child.Item) => {
      if (single) {
        return onSingleSubmit(item);
      }

      if (singleSelect) {
        const isAlreadySelected = children.some(({ id }) => id === item.id);
        return setChildren(isAlreadySelected ? [] : [item]);
      }

      setChildren(
        getNewArr({
          entities: children,
          entity: item,
          key: 'id',
        }),
      );
    },
    [single, singleSelect, onSingleSubmit, setChildren, children],
  );

  const isViewTags = !!withTags && !!tags?.length;

  const isViewGroups = !!withGroups;

  return {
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
  };
};
