import { Event } from '@/bus/event';
import { Family, familyActions } from '@/bus/family';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '@/hooks';
import { isApiError } from '@/guards';

interface Args {
  event: Event.Detail;
}

export const useData = ({ event }: Args) => {
  const dispatch = useAppDispatch();

  const hostFamilyId = event.hostFamily;
  const [hostFamily, setHostFamily] = useState<Family.Detail | null>(null);

  useEffect(() => {
    const fetchHostFamily = async () => {
      const response = await dispatch(
        familyActions.fetchDetailAsync({
          id: hostFamilyId,
          withoutLoading: true,
        }),
      ).unwrap();

      if (isApiError(response)) {
        setHostFamily(null);
      } else {
        setHostFamily(response?.data || null);
      }
    };

    fetchHostFamily();
  }, [hostFamilyId, dispatch]);

  return {
    hostFamily,
  };
};
