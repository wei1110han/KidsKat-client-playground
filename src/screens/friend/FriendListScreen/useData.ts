import { friendActions, friendSelectors } from '@/bus/friend';
import { Invite, inviteActions, inviteSelectors } from '@/bus/invite';
import { notificationSelectors } from '@/bus/notification';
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

  const fullItems = useSelector(friendSelectors.getFullItems);
  const friendshipNotifications = useSelector(
    notificationSelectors.getFriendshipItems,
  );
  const tags = useSelector(tagSelectors.getItems);

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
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

  const items = useMemo(() => {
    if (!selectedTag) {
      return fullItems;
    }

    return tags.find(({ id }) => id === selectedTag.id)?.kids || [];
  }, [selectedTag, fullItems, tags]);

  return {
    items,
    isLoading,
    modalState,
    setModalState,
    tags,
    selectedTag,
    setSelectedTag,
    friendshipNotifications,
    fullItems,
  };
};
