import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { useSelector } from 'react-redux';

export const useData = () => {
  const family = useSelector(familySelectors.getDetail);

  const isLoading = useSelector(uiSelectors.getLoading('family'));

  return { family, isLoading };
};
