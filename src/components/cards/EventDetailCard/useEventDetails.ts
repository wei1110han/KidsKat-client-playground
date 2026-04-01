import { Event, INVITE_EVENT_ICONS, InviteEventIcons } from '@/bus/event';
import { ReactNode, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  EventDetailCardVariants,
  TEXT_COLOR_CONFIG,
  TEXT_TYPE_CONFIG,
} from './constants';
import { TypographyProps } from '@/components';
import { getMe } from '@/bus/user/selectors';
import { HostFamily } from './types';

interface Args {
  event: Event.Detail;
  isMine: boolean;
  variant: EventDetailCardVariants;
  hostFamily?: HostFamily;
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
  hostFamily,
}) => {
  const user = useSelector(getMe);

  const myFamilyIsComing = useMemo(
    () =>
      (event?.guestKids || []).some(
        (kid) => kid.familyId === user?.family.id && kid.status === 'COMING',
      ),
    [event?.guestKids, user?.family.id],
  );

  const hostKids = useMemo(
    () => [...(event?.hostKids ?? [])].sort((prev, curr) => prev.id - curr.id),
    [event?.hostKids],
  );

  const phoneInfo = useMemo(() => {
    if (!hostFamily?.parents?.length) return '';

    return hostFamily.parents
      .map(({ name, phoneNumber }) =>
        [name, phoneNumber].filter(Boolean).join(' '),
      )
      .join(', ');
  }, [hostFamily?.parents]);

  const isPreviouslyAccepted = Boolean(
    event.type === 'INVITE' && myFamilyIsComing && !isMine,
  );

  const inviteIcon =
    INVITE_EVENT_ICONS[event?.eventIcon || InviteEventIcons.Occasions];

  const hostName = hostKids?.[0]?.name;

  const location = event?.location || '';

  const textColor = TEXT_COLOR_CONFIG[variant];

  const textType = TEXT_TYPE_CONFIG[variant];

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
