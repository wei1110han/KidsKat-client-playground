// import { childSelectors } from '@/bus/child';
import { familySelectors } from '@/bus/family';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const family = useSelector(familySelectors.getMyDetail);

  const children = useMemo(() => family?.kids || [], [family]);

  return { children };
};
