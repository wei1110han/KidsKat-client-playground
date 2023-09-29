import { Family } from '@/bus/family';
import { useState } from 'react';
import { Share } from 'react-native';

export const useData = () => {
  const [value, setValue] = useState('');
  const [family, setFamily] = useState<Family.Item | null>(null);

  const onShare = () => {
    Share.share({
      message: 'Join to KidsKat',
      url: '',
    });
  };

  return { value, setValue, family, setFamily, onShare };
};
