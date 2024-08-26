import { EventCard, Typography } from '@/components';

import { styles } from './styles';

import ArrowIcon from '../assets/arrow.svg';

import { EventTypePlate, GuestMessage, HostMessage } from '../components';
import { EVENT_COLORS, Event } from '@/bus/event';
import { View } from 'react-native';
import { EventTypeLayout } from '../layouts';

const EVENT: Event.Item = {
  capacity: 0,
  endDate: new Date().toISOString(),
  startDate: new Date().toISOString(),
  eventIcon: 2,
  hostFamily: 0,
  type: 'OPEN_HOUSE',
  location: 'My place or nearby',
  id: 0,
  note: '',
  oldEndDate: '',
  oldStartDate: '',
  status: 'CREATED',
  viewed: true,
  hostKids: [{ avatar: 3, type: 'KID', birthYear: 1, id: 0, name: 'Vivi' }],
  eventEmailInvitations: [],
  guestKids: [],
};

export const OpenHouseSlideOnboarding = () => {
  return (
    <EventTypeLayout
      event={EVENT}
      hostMessage="No school today, just chilling at my house."
      name="Vivi"
      staticDate="3-5 pm"
      guestMessage={
        <>
          Sending an “
          <Typography
            type="footnoteBold"
            style={{ color: EVENT_COLORS.OPEN_HOUSE }}>
            Open house
          </Typography>
          ”, so my friends can come by for a casual playdate, nothing too
          formal.
        </>
      }
    />
  );
};
