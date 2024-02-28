import { friendActions, friendSelectors } from '@/bus/friend';
import { inviteSelectors } from '@/bus/invite';
import { Tag, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface ModalState {
  visible: boolean;
  id: number | null;
}

export const useData = () => {
  const [modalState, setModalState] = useState<ModalState>({
    visible: false,
    id: null,
  });
  const [selectedTag, setSelectedTag] = useState<Tag.Item | null>(null);

  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoadings(['friend', 'tag']));

  console.log(isLoading);

  const _items = useSelector(friendSelectors.getItems);
  const fullItems = useSelector(friendSelectors.getFullItems);
  const invites = useSelector(inviteSelectors.getItems);
  const tags = useSelector(tagSelectors.getItems);

  const bootstrap = useCallback(() => {
    dispatch(
      friendActions.fetchItemsAsync(
        selectedTag ? { tagId: selectedTag.id } : {},
      ),
    );
  }, [selectedTag]);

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
    invites,
  };
};
