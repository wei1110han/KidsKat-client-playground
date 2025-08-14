import { useCallback, useEffect, useMemo, useRef } from 'react';
import { FlatList, InteractionManager } from 'react-native';
import { ExtendedItem, SelectedItem } from './types';
import { Group } from '@/bus/group';

const ALL_BUTTON_INDEX = 1;

interface Args {
  isEditable?: boolean;
  isShownAllBtn: boolean;
  groups: Group.Item[];
  selected: SelectedItem | null;
  onSelectGroup: (group: SelectedItem | null) => void;
  onPreselect?: (callback: (item: ExtendedItem, index: number) => void) => void;
  onFocus?: (callback: (index: number) => void) => void;
}

export const useData = ({
  isEditable,
  groups,
  selected,
  isShownAllBtn,
  onSelectGroup,
  onPreselect,
  onFocus,
}: Args) => {
  const flatListRef = useRef<FlatList>(null);
  const isGroups = useMemo(() => !!groups?.length, [groups?.length]);

  const data = useMemo(() => {
    const result: ExtendedItem[] = [];

    if (isEditable) {
      result.push({
        id: 'addBtn',
        name: '+ Group',
        code: 0,
        passcode: 0,
        ownerFamily: {} as Group.Item['ownerFamily'],
        isSpecial: true,
        participatedFamilies: [],
      } as ExtendedItem);
    }

    if (isShownAllBtn) {
      result.push({
        id: 'all',
        name: 'ALL',
        isSpecial: true,
        participatedFamilies: [],
        code: 0,
        passcode: 0,
        ownerFamily: {} as Group.Item['ownerFamily'],
      });
    }

    groups?.forEach(group =>
      result.push({
        ...group,
        isSpecial: false,
        participatedFamilies: group.participatedFamilies || [],
      }),
    );

    return result;
  }, [groups, isEditable, isShownAllBtn]);

  const handleFocus = useCallback(
    (index: number) => {
      if (!isGroups) return;

      const itemsCount = data.length;
      if (index < 0 || index >= itemsCount) return;

      InteractionManager.runAfterInteractions(() => {
        flatListRef.current?.scrollToIndex({
          animated: true,
          index,
          viewPosition: 0.5,
        });
      });
    },
    [isGroups, data],
  );

  const handleClick = useCallback(
    (item: ExtendedItem, index: number) => {
      if (selected?.type === 'group' && selected?.id === item.id) {
        // Deselect action
        handleFocus(ALL_BUTTON_INDEX);
        onSelectGroup(null);
        return;
      }
      onSelectGroup({ id: item.id as number, type: 'group' });
      handleFocus(index);
    },
    [onSelectGroup, selected],
  );

  useEffect(() => {
    if (onFocus) {
      onFocus(handleFocus);
    }

    if (onPreselect) {
      onPreselect(handleClick);
    }

    if (selected?.type === 'tag') {
      return;
    }

    if (selected && !groups.some(({ id }) => id === selected?.id)) {
      onSelectGroup(null);
    }
  }, [groups, selected, isGroups]);

  return {
    data,
    listRef: flatListRef,
    handleClick,
    handleFocus,
  };
};
