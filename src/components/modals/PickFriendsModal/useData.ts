import { friendActions, friendSelectors } from '@/bus/friend';
import { Tag, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch, useQueryRefresh } from '@/hooks';
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const tags = useSelector(tagSelectors.getItems);

  const childItems = useSelector(friendSelectors.getItems);
  const items = useSelector(friendSelectors.getFullItems);

  const isLoading = useSelector(uiSelectors.getLoading('friend'));

  const [selectedTag, setSelectedTag] = useState<Tag.Item | null>(null);

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(
      () => (selectedTag ? { tagId: selectedTag.id } : {}),
      [selectedTag],
    ),
  });

  return { items, childItems, tags, selectedTag, setSelectedTag, isLoading };
};
