import React from 'react';
import { View } from 'react-native';

import { EventCard } from './EventCard';

// export type EventTypes = 'OPEN_HOUSE' | 'HEADING_TO' | 'INVITE';

const currentDate = new Date();
const prevDate = new Date(currentDate);

prevDate.setHours(prevDate.getHours() - 2);

const BASE = {
  hostKids: [
    {
      name: 'Kelly',
    },
  ],
  startDate: prevDate.toISOString(),
  endDate: currentDate.toISOString(),
  oldStartDate: prevDate.toISOString(),
  oldEndDate: currentDate.toISOString(),

  location: 'Garden st, 1235',
};

const EVENT1 = {
  ...BASE,
  type: 'OPEN_HOUSE',
};

const EVENT2 = {
  ...BASE,
  type: 'HEADING_TO',
};

const EVENT3 = {
  ...BASE,
  type: 'INVITE',
};

const EventCardMeta = {
  title: 'components/cards/EventCard',
  component: EventCard,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
          marginHorizontal: 24,
          gap: 16,
        }}>
        <EventCard event={EVENT1} />
        <EventCard event={EVENT2} isNew />
        <EventCard event={EVENT3} />

        <EventCard event={EVENT1} isNew isNotReacted />
        <EventCard event={EVENT2} isNotReacted />
        <EventCard event={EVENT3} isNotReacted />
      </View>
    ),
  ],
};

export default EventCardMeta;

export const Basic = {};
