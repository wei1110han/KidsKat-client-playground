import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { RouteProp } from '@react-navigation/native';
import { FriendStackParamList } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';
import { familySelectors } from '@/bus/family';
import { Friend, friendActions, friendSelectors } from '@/bus/friend';
import { Group, groupActions, groupSelectors } from '@/bus/group';
import { Child } from '@/bus/child';
import { Invite, inviteActions } from '@/bus/invite';
import { notificationSelectors } from '@/bus/notification';
import { tagActions, tagSelectors } from '@/bus/tag';
import { uiSelectors } from '@/bus/ui';
import { userSelectors } from '@/bus/user';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { ExtendedItem } from '@/components/Groups/types';
import { useActionMiddleware, useAppDispatch, useQueryRefresh } from '@/hooks';

interface Args {
  route: RouteProp<FriendStackParamList, Routes.FRIEND_LIST>;
}

interface ModalState {
  visible: boolean;
  id: number | null;
}

interface SelectedItem {
  id: number | null;
  type: 'tag' | 'group' | null;
}

type SelectedItemState = SelectedItem | null;

const FIRST_INDEX = 1;
// This offset takes into account that there are 2 virtual elements in the groups, the "All" button and the "+Group" button
const UPDATE_GROUP_INDEX_WITH_PLUS_BUTTONS = FIRST_INDEX + 1;

export const useData = ({ route }: Args) => {
  const dispatch = useAppDispatch();

  const focusRef = useRef<((index: number) => void) | null>(null);

  const preselectRef = useRef<
    ((item: ExtendedItem, index: number) => void) | null
  >(null);

  const [modalState, setModalState] = useState<ModalState>({
    visible: false,
    id: null,
  });

  const [groupModalState, setGroupModalState] = useState<ModalState>({
    visible: false,
    id: null,
  });

  const [selectedItem, setSelectedItem] = useState<SelectedItemState>({
    id: null,
    type: null,
  });

  const isLoading = useSelector(
    uiSelectors.getLoadings(['friend', 'tag', 'group']),
  );

  const fullItems = useSelector(friendSelectors.getFullItems);
  const friendshipNotifications = useSelector(
    notificationSelectors.getFriendshipItems,
  );
  const tags = useSelector(tagSelectors.getItems);
  const user = useSelector(userSelectors.getMe);
  const groups = useSelector(groupSelectors.getItems);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const ownerId = useMemo(() => {
    if (selectedItem?.type === 'group') {
      return groups.find(({ id }) => id === selectedItem.id)?.ownerFamily.id;
    }
    return null;
  }, [groups, selectedItem]);

  const isMine = useMemo(() => ownerId === myFamily?.id, [ownerId, myFamily]);

  const hasContent = useMemo(
    () => tags?.length || groups?.length,
    [tags?.length, groups?.length],
  );

  useQueryRefresh({
    fetcher: friendActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  useQueryRefresh({
    fetcher: tagActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  useQueryRefresh({
    fetcher: groupActions.fetchItemsAsync,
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

  const handleOnFocus = useCallback(
    (code: number | null) => {
      if (!code) {
        setTimeout(() => focusRef.current?.(FIRST_INDEX), 500);
      }

      const group = groups.find((item) => item.code === code);

      if (group && focusRef?.current) {
        const index = group ? groups.indexOf(group) : 1;

        setTimeout(() => {
          return focusRef.current?.(
            index + UPDATE_GROUP_INDEX_WITH_PLUS_BUTTONS,
          );
        }, 500);
      }
    },
    [groups],
  );

  const handleOnPreselect = useCallback(
    (code: number | null, delay = 500) => {
      const group = groups.find((item) => item.code === code);

      if (group && preselectRef?.current) {
        const index = group ? groups.indexOf(group) : 1;

        setTimeout(() => {
          return preselectRef.current?.(
            group as ExtendedItem,
            index + UPDATE_GROUP_INDEX_WITH_PLUS_BUTTONS,
          );
        }, delay);
      }
    },
    [groups],
  );

  const items = useMemo((): (Friend.Item | Child.Item | Group.OwnerFamily)[] => {
    if (!selectedItem) {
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

        return updatedParticipatedFamilies;
      }

      return [];
    }

    return [];
  }, [selectedItem, fullItems, tags, groups]);

  const hasFriends = useMemo(() => !!fullItems?.length, [fullItems]);

  const onLeave = useActionMiddleware(async () => {
    if (selectedItem?.type === 'group' && selectedItem.id) {
      const response = await dispatch(
        groupActions.leaveItemAsync({ id: selectedItem.id }),
      ).unwrap();

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          type: 'error',
          position: 'top',
        });
      }

      setSelectedItem({ id: null, type: null });
      showToast({
        title: 'You have left the group. ',
        type: 'info',
        props: {
          icon: 'funny_face',
        },
      });

      setTimeout(() => focusRef.current?.(FIRST_INDEX), 500);
    }
  });

  useEffect(() => {
    if (route.params?.connectedGroupCode) {
      handleOnPreselect(route.params.connectedGroupCode, 1200);
    }
  }, [route.params?.connectedGroupCode]);

  return {
    myFamilyId: user?.family?.id,
    items,
    focusRef,
    hasFriends,
    preselectRef,
    isLoading,
    modalState,
    setModalState,
    groupModalState,
    setGroupModalState,
    handleOnFocus,
    handleOnPreselect,
    tags,
    groups,
    selectedItem,
    setSelectedItem,
    friendshipNotifications,
    fullItems,
    isMine,
    onLeave,
    hasContent,
    ownerId,
  };
};
