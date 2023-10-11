// import { familySelectors } from '@/bus/family';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  //   const family = useSelector(familySelectors.getMyDetail);

  //   const kids = useMemo(() => family?.kids || [], [family]);

  return { kids: [] };
};
