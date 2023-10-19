import { familySelectors } from '@/bus/family';
import { UseScrollReturn } from '@/hooks';
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

const ALL = { name: 'All', id: 0 };

interface Args {
  dates: UseScrollReturn['dates'];
}

export const useData = ({ dates }: Args) => {
  const [selectedChild, setSelectedChild] = useState(ALL);
  const family = useSelector(familySelectors.getMyDetail);

  const kids = useMemo(
    () => [ALL, ...(family?.kids || []), { name: 'Friends', id: -1 }],
    [family],
  );

  const range = useMemo(() => {
    const _dates = dates[1];

    if (!dates) return {};

    const { weeks } = _dates;

    const { date: startDate } = weeks[0][0];
    const { date: endDate } = weeks[weeks.length - 1][6];

    return { endDate, startDate };
  }, [dates]);

  console.log(range);

  return { kids, selectedChild, setSelectedChild };
};
