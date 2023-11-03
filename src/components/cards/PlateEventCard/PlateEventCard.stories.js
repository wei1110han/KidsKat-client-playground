import React from 'react';
import { View } from 'react-native';

import { PlateEventCard } from './PlateEventCard';

// export type EventTypes = 'OPEN_HOUSE' | 'HEADING_TO' | 'INVITE';

const currentDate = new Date();
const prevDate = new Date(currentDate);

prevDate.setHours(prevDate.getHours() - 2);

const BASE = {
  hostKids: [
    {
      name: 'Max',
      type: 'KID',
      avatar: 2,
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

const PlateEventCardMeta = {
  title: 'components/cards/PlateEventCard',
  component: PlateEventCard,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
          marginHorizontal: 24,
          gap: 8,
          flexWrap: 'wrap',
          flexDirection: 'row',
        }}>
        <PlateEventCard event={EVENT1} />
        <PlateEventCard event={EVENT2} />
        <PlateEventCard event={EVENT3} />

        <PlateEventCard event={EVENT1} isNotReacted />
        <PlateEventCard event={EVENT2} isNotReacted />
        <PlateEventCard event={EVENT3} isNotReacted />
      </View>
    ),
  ],
};

export default PlateEventCardMeta;

export const Basic = {};
