import { Family, familyActions, familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { useDebounce } from '@/hooks';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useState } from 'react';
import { Share } from 'react-native';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [value, setValue] = useState('');
  const [family, setFamily] = useState<Family.Item | null>(null);

  const items = useSelector(familySelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('family'));

  const phoneNumber = useDebounce(value);

  const onShare = () => {
    Share.share({
      message: 'Join to KidsKat',
      url: '',
    });
  };

  const bootstrap = useCallback(() => {
    if (phoneNumber) {
      dispatch(familyActions.fetchItemsAsync({ phoneNumber }));
    }
  }, [phoneNumber]);

  useEffect(() => {
    bootstrap;
  }, [bootstrap]);

  return { value, setValue, family, setFamily, onShare, items, isLoading };
};
