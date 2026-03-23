import { Event, INVITE_EVENT_ICONS } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { ReactNode, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  EventDetailCardVariants,
  LOCATION_LENGTH,
  TEXT_COLOR_CONFIG,
  TEXT_TYPE_CONFIG,
} from './constants';
import { TypographyProps } from '@/components';
import { getMe } from '@/bus/user/selectors';

interface Args {
  event: Event.Detail;
  isMine: boolean;
  variant: EventDetailCardVariants;
}

interface Result {
  textColor: TypographyProps['color'];
  textType: TypographyProps['type'];
  isPreviouslyAccepted: boolean;
  inviteIcon: ReactNode;
  hostName: string;
  phoneInfo: string;
  location: string;
  hostKids: Event.Detail['hostKids'];
}

type UseEventDetails = (args: Args) => Result;

export const useEventDetails: UseEventDetails = ({
  event,
  isMine,
  variant,
}) => {
  const textColor = TEXT_COLOR_CONFIG[variant];

  const textType = TEXT_TYPE_CONFIG[variant];

  const myFamily = useSelector(familySelectors.getMyDetail);
  const user = useSelector(getMe);

  const myFamilyIsComing = useMemo(
    () =>
      (event?.guestKids || []).some(
        (kid) => kid.familyId === myFamily?.id && kid.status === 'COMING',
      ),
    [event?.guestKids, myFamily?.id],
  );

  const isPreviouslyAccepted = Boolean(
    event.type === 'INVITE' && myFamilyIsComing && !isMine,
  );

  const inviteIcon = INVITE_EVENT_ICONS[event?.eventIcon] ?? INVITE_EVENT_ICONS[1];

  const hostKids = useMemo(
    () => [...(event?.hostKids ?? [])].sort((prev, curr) => prev.id - curr.id),
    [event?.hostKids],
  );

  const hostName = hostKids?.[0]?.name;

  const name = event.createdByUser?.name ?? user?.name;
  const phone = event.createdByUser?.phoneNumber ?? user?.phoneNumber;
  const phoneInfo = [name, phone].filter(Boolean).join(' ');

  const location = useMemo(() => {
    if (!event?.location) return '';

    const ending = event.location.length > LOCATION_LENGTH ? '...' : '';

    const shortened = event.location.slice(0, LOCATION_LENGTH);

    return shortened + ending;
  }, [event?.location]);

  return {
    textColor,
    textType,
    isPreviouslyAccepted,
    inviteIcon,
    hostName,
    phoneInfo,
    location,
    hostKids,
  };
};
