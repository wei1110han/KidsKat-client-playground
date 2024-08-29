import { Typography } from '@/components';
import { EVENT_COLORS, Event } from '@/bus/event';
import { EventTypeLayout } from '../layouts';

const EVENT: Event.Item = {
  capacity: 0,
  endDate: new Date().toISOString(),
  startDate: new Date().toISOString(),
  eventIcon: 2,
  hostFamily: 0,
  type: 'INVITE',
  location: 'Jumping fun',
  id: 0,
  note: '',
  oldEndDate: '',
  oldStartDate: '',
  status: 'CREATED',
  viewed: true,
  hostKids: [{ avatar: 6, type: 'KID', birthYear: 1, id: 0, name: 'Max' }],
  eventEmailInvitations: [],
  guestKids: [],
};

export const InviteSlideOnboarding = () => {
  return (
    <EventTypeLayout
      event={EVENT}
      hostMessage="I’m having a birthday party, YAY!"
      name="Max"
      staticDate="2-4pm, 6/22"
      guestMessage={
        <>
          I’m sending an “
          <Typography
            type="footnoteBold"
            style={{ color: EVENT_COLORS.INVITE }}>
            Invite
          </Typography>
          ” to my friends.
        </>
      }
    />
  );
};
