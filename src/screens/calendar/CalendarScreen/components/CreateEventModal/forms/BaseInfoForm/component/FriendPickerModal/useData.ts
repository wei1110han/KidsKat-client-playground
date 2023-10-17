import { Family } from '@/bus/family';
import { friendActions, friendSelectors } from '@/bus/friend';
import { Tag, tagSelectors } from '@/bus/tag';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const tags = useSelector(tagSelectors.getItems);
  const families = useSelector(friendSelectors.getFullItems);

  const [selectedTag, setSelectedTag] = useState<Tag.Item | null>(null);
  const [family, setFamily] = useState<Family.Detail | null>(null);

  const bootstrap = useCallback(() => {
    dispatch(friendActions.fetchItemsAsync({}));
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { tags, selectedTag, setSelectedTag, families, family, setFamily };
};
