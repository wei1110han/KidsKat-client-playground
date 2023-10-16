import { friendActions, friendSelectors } from '@/bus/friend';
import { Tag, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface ModalState {
  visible: boolean;
  tag: Tag.Item | null;
}

export const useData = () => {
  const [modalState, setModalState] = useState<ModalState>({
    visible: false,
    tag: null,
  });
  const [selectedTag, setSelectedTag] = useState<Tag.Item | null>(null);

  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoadings(['friend', 'tag']));
  const _items = useSelector(friendSelectors.getItems);
  const fullItems = useSelector(friendSelectors.getFullItems);
  const tags = useSelector(tagSelectors.getItems);

  const bootstrap = useCallback(() => {
    dispatch(friendActions.fetchItemsAsync({}));
  }, [dispatch]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return {
    items: !selectedTag ? fullItems : _items,
    isLoading,
    modalState,
    setModalState,
    tags,
    selectedTag,
    setSelectedTag,
  };
};
