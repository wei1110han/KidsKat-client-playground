import { childActions, childSelectors } from '@/bus/child';
import { familySelectors } from '@/bus/family';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const family = useSelector(familySelectors.getMyDetail);

  const children = useMemo(() => family?.kids || [], [family]);

  return { children };
};
