import { familySelectors } from '@/bus/family';
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

const ALL = { name: 'All', id: 0 };

export const useData = () => {
  const [selectedChild, setSelectedChild] = useState(ALL);
  const family = useSelector(familySelectors.getMyDetail);

  const kids = useMemo(
    () => [ALL, ...(family?.kids || []), { name: 'Friends', id: -1 }],
    [family],
  );

  return { kids, selectedChild, setSelectedChild };
};
