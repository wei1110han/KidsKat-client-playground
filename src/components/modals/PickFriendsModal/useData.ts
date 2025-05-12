import { useSelector } from 'react-redux';
import { useCallback, useMemo, useRef, useState } from 'react';

import { friendActions, friendSelectors } from '@/bus/friend';
import { Tag, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { useQueryRefresh } from '@/hooks';
import type { TypographyProps } from '@/components/base';
import { groupActions, groupSelectors } from '@/bus/group';
import { familySelectors } from '@/bus/family';

export enum ContentViewMode {
  FRIENDS_MODE = 'FRIENDS_MODE',
  EMAILS_MODE = 'EMAILS_MODE',
}

interface SelectedItem {
  id: number | null;
  type: 'tag' | 'group' | null;
}

type SelectedItemState = SelectedItem | null;

const FIRST_INDEX = 1;

export const useData = () => {
  const tags = useSelector(tagSelectors.getItems);

  const focusRef = useRef<((index: number) => void) | null>(null);

  const fullItems = useSelector(friendSelectors.getFullItems);
  const myFamily = useSelector(familySelectors.getMyDetail);
  const groups = useSelector(groupSelectors.getItems);

  const isLoading = useSelector(uiSelectors.getLoading('friend'));

  const [selectedItem, setSelectedItem] = useState<SelectedItemState>({
    id: null,
    type: null,
  });
  const [savedEmails, setSavedEmails] = useState<string>('');
  const [contentViewMode, setContentViewMode] = useState<ContentViewMode>(
    ContentViewMode.FRIENDS_MODE,
  );

  const ownerId = useMemo(() => {
    if (selectedItem?.type === 'group') {
      return groups.find(({ id }) => id === selectedItem.id)?.ownerFamily.id;
    }
    return null;
  }, [groups, selectedItem]);

  useQueryRefresh({
    fetcher: groupActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(
      () =>
        selectedItem && selectedItem.type === 'tag' && selectedItem.id
          ? { tagId: selectedItem.id }
          : {},
      [selectedItem],
    ),
  });

  const onUnFocus = () =>
    setTimeout(() => focusRef.current?.(FIRST_INDEX), 500);

  const getTypeAndColor = useCallback(
    (mode: ContentViewMode): Pick<TypographyProps, 'color' | 'type'> => {
      const isActive = contentViewMode === mode;
      return {
        color: isActive ? 'default' : 'disabled',
        type: isActive ? 'headlineBold' : 'headlineLight',
      };
    },
    [contentViewMode],
  );

  const onSwitchMode = useCallback(
    (mode: ContentViewMode) => {
      if (contentViewMode !== mode) {
        setContentViewMode(mode);
      }
    },
    [contentViewMode],
  );

  const items = useMemo(() => {
    if (!selectedItem?.type) {
      return fullItems;
    }

    if (selectedItem.type === 'tag') {
      return tags.find(({ id }) => id === selectedItem.id)?.kids || [];
    }

    if (selectedItem.type === 'group') {
      const selectedGroup = groups.find(({ id }) => id === selectedItem.id);

      if (selectedGroup) {
        const { participatedFamilies, ownerFamily } = selectedGroup;

        const updatedParticipatedFamilies = [
          ownerFamily,
          ...participatedFamilies,
        ];

        return updatedParticipatedFamilies.filter(f => f.id !== myFamily?.id);
      }

      return [];
    }

    return [];
  }, [selectedItem, fullItems, tags, groups, myFamily]);

  const hasFriends = useMemo(() => !!fullItems?.length, [fullItems]);

  return {
    tags,
    items,
    hasFriends,
    focusRef,
    fullItems,
    isLoading,
    selectedItem,
    savedEmails,
    contentViewMode,
    onSwitchMode,
    setSelectedItem,
    setSavedEmails,
    getTypeAndColor,
    onUnFocus,
    groups,
    ownerId,
  };
};
