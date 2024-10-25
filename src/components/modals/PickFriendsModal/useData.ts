import { friendActions, friendSelectors } from '@/bus/friend';
import { Tag, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { useQueryRefresh } from '@/hooks';
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const tags = useSelector(tagSelectors.getItems);

  const fullItems = useSelector(friendSelectors.getFullItems);

  const isLoading = useSelector(uiSelectors.getLoading('friend'));

  const [selectedTag, setSelectedTag] = useState<Tag.Item | null>(null);
  const [savedEmails, setSavedEmails] = useState<string>('');

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(
      () => (selectedTag ? { tagId: selectedTag.id } : {}),
      [selectedTag],
    ),
  });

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
    setSelectedTag,
    setSavedEmails,
  };
};
