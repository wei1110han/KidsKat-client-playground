import { useSelector } from 'react-redux';
import { useCallback, useMemo, useState } from 'react';

import { friendActions, friendSelectors } from '@/bus/friend';
import { Tag, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { useQueryRefresh } from '@/hooks';
import type { TypographyProps } from '@/components/base';

export enum ContentViewMode {
  FRIENDS_MODE = 'FRIENDS_MODE',
  EMAILS_MODE = 'EMAILS_MODE',
}

export const useData = () => {
  const tags = useSelector(tagSelectors.getItems);

  const fullItems = useSelector(friendSelectors.getFullItems);

  const isLoading = useSelector(uiSelectors.getLoading('friend'));

  const [selectedTag, setSelectedTag] = useState<Tag.Item | null>(null);
  const [savedEmails, setSavedEmails] = useState<string>('');
  const [contentViewMode, setContentViewMode] = useState<ContentViewMode>(
    ContentViewMode.FRIENDS_MODE,
  );

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(
      () => (selectedTag ? { tagId: selectedTag.id } : {}),
      [selectedTag],
    ),
  });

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
    if (!selectedTag) {
      return fullItems;
    }

    return tags.find(({ id }) => id === selectedTag.id)?.kids || [];
  }, [selectedTag, fullItems, tags]);

  return {
    tags,
    items,
    isLoading,
    selectedTag,
    savedEmails,
    contentViewMode,
    onSwitchMode,
    setSelectedTag,
    setSavedEmails,
    getTypeAndColor,
  };
};
