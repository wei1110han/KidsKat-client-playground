import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { groupKidsByFamily } from '@/helpers';
import { eventSelectors } from '@/bus/event';

interface Args {
  familyId?: number;
}

export const useData = ({ familyId }: Args) => {
  const detail = useSelector(eventSelectors.getDetail);
  const kids = useMemo(() => {
    if (!detail || !detail?.hostKids) return [];

    const guestKidsByFamilyId = detail.guestKids.filter(
      kid => kid.familyId === familyId,
    );

    return [
      ...(groupKidsByFamily(guestKidsByFamilyId || []).map(child => {
        return {
          ...child,
          isAccepted: child.status === 'COMING',
        };
      }) || []),
    ];
  }, [detail, familyId]);

  return {
    kids,
  };
};
