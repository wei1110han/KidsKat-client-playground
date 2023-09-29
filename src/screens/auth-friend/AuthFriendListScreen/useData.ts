import { Family, familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { useState } from 'react';
import { Share } from 'react-native';
import { useSelector } from 'react-redux';

export const useData = () => {
  const [value, setValue] = useState('');
  const [family, setFamily] = useState<Family.Item | null>(null);

  const items = useSelector(familySelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('family'));

  const onShare = () => {
    Share.share({
      message: 'Join to KidsKat',
      url: '',
    });
  };

  return { value, setValue, family, setFamily, onShare, items, isLoading };
};
