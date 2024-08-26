import { Typography } from '@/components';
import { EVENT_COLORS, Event } from '@/bus/event';

import { EventTypeLayout } from '../layouts';

const EVENT: Event.Item = {
  capacity: 0,
  endDate: new Date().toISOString(),
  startDate: new Date().toISOString(),
  eventIcon: 2,
  hostFamily: 0,
  type: 'HEADING_TO',
  location: 'Town Gym',
  id: 0,
  note: '',
  oldEndDate: '',
  oldStartDate: '',
  status: 'CREATED',
  viewed: true,
  hostKids: [{ avatar: 0, type: 'KID', birthYear: 1, id: 0, name: 'Emilie' }],
  eventEmailInvitations: [],
  guestKids: [],
};

export const HeadingToSlideOnboarding = () => {
  return (
    <EventTypeLayout
      event={EVENT}
      hostMessage="I’m heading to the basketball court."
      name="Emilie"
      staticDate="10-11 am"
      guestMessage={
        <>
          Sent a “
          <Typography
            type="footnoteBold"
            style={{ color: EVENT_COLORS.HEADING_TO }}>
            Heading to
          </Typography>
          ” to let my friends know I’ll be there. No need to coordinate, just
          come if they can.
        </>
      }
    />
  );
};
