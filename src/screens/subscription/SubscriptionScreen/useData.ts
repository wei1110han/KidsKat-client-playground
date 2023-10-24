import { familySelectors } from '@/bus/family';
import { useSelector } from 'react-redux';

export const useData = () => {
  const family = useSelector(familySelectors.getMyDetail);

  return { family };
};
