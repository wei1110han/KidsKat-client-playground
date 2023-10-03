import React from 'react';
import { View } from 'react-native';

import { EventCard } from './EventCard';

// export type EventTypes = 'open-house' | 'heading-to' | 'invite';

const currentDate = new Date();
const prevDate = new Date(currentDate);

prevDate.setHours(prevDate.getHours() - 2);

const BASE = {
  creator: {
    name: 'Max',
  },
  startTimestamp: prevDate.toISOString(),
  endTimestamp: currentDate.toISOString(),

  location: 'Garden st, 1235',
};

const EVENT1 = {
  ...BASE,
  type: 'open-house',
};

const EVENT2 = {
  ...BASE,
  type: 'heading-to',
};

const EVENT3 = {
  ...BASE,
  type: 'invite',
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
        <EventCard event={EVENT2} />
        <EventCard event={EVENT3} />
      </View>
    ),
  ],
};

export default EventCardMeta;

export const Basic = {};
