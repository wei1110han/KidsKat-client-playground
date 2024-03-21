import { Invite, inviteActions, inviteSelectors } from '@/bus/invite';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch, useQueryRefresh } from '@/hooks';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const { incoming, outgoing } = useSelector(inviteSelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('sign_in'));

  useQueryRefresh({
    fetcher: inviteActions.bootstrapItemsAsync,
    params: useMemo(() => ({}), []),
  });

  const onAccept = async (item: Invite.Item) => {
    const response = await dispatch(
      inviteActions.acceptItemAsync({
        friendFamilyId: item.familyId,
        id: item.id,
      }),
    ).unwrap();

    if (isApiError(response)) {
      showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
        bottomOffset: 100,
      });
    }
  };
  const onDecline = async (item: Invite.Item) => {
    const response = await dispatch(
      inviteActions.declineItemAsync({
        friendFamilyId: item.familyId,
        id: item.id,
      }),
    ).unwrap();

    if (isApiError(response)) {
      showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
        bottomOffset: 100,
      });
    }
  };

  return { isLoading, incoming, outgoing, onAccept, onDecline };
};
