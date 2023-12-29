import { Family, familyActions, familySelectors } from '@/bus/family';
import { inviteActions } from '@/bus/invite';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { useDebounce } from '@/hooks';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Share } from 'react-native';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [value, setValue] = useState('');
  const [family, setFamily] = useState<Family.Item | null>(null);
  const [wasSent, setWasSent] = useState(false);

  const items = useSelector(familySelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('family'));

  const myFamily = useSelector(familySelectors.getMyDetail);

  const phoneNumber = useDebounce(value);

  const onShare = () => {
    Share.share({
      message: 'Join to KidsKat',
      url: '',
    });
  };

  const bootstrap = useCallback(async () => {
    if (phoneNumber) {
      dispatch(
        familyActions.fetchItemsAsync({
          phoneNumber: phoneNumber.replace(/\D/g, ''),
        }),
      );
    }
  }, [phoneNumber]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const onCreate = async (note: string) => {
    if (family) {
      const response = await dispatch(
        inviteActions.createItemAsync({
          note,
          friendFamilyId: family.id,
        }),
      ).unwrap();

      setFamily(null);

      if (isApiError(response)) {
        return showToast({
          title: response.error.message,
          bottomOffset: 158,
          type: 'error',
        });
      }
      showToast({
        title: 'Request sent',
        bottomOffset: 158,
        type: 'info',
      });
      setWasSent(true);
    }
  };

  return {
    value,
    setValue,
    family,
    setFamily,
    onShare,
    items,
    isLoading,
    onCreate,
    wasSent,
    setWasSent,
    myFamily,
  };
};
