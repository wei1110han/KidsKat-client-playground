import { friendActions, friendSelectors } from '@/bus/friend';
import { Invite, inviteActions, inviteSelectors } from '@/bus/invite';
import { Tag, tagActions, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch, useQueryRefresh } from '@/hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';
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

  const isLoading = useSelector(uiSelectors.getLoadings(['friend', 'tag']));

  const _items = useSelector(friendSelectors.getItems);
  const fullItems = useSelector(friendSelectors.getFullItems);
  const invites = useSelector(inviteSelectors.getItems);
  const tags = useSelector(tagSelectors.getItems);

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(
      () => (selectedTag ? { tagId: selectedTag.id } : {}),
      [selectedTag],
    ),
  });

  useQueryRefresh({
    fetcher: tagActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  useQueryRefresh({
    fetcher: inviteActions.fetchItemsAsync,
    params: useMemo(
      () => ({
        type: 'incoming' as Invite.Types,
      }),
      [],
    ),
  });

  return {
    items: !selectedTag ? fullItems : _items,
    isLoading,
    modalState,
    setModalState,
    tags,
    selectedTag,
    setSelectedTag,
    invites,
    fullItems,
  };
};
