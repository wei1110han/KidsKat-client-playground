import React from 'react';
import { View } from 'react-native';

import { NotificationCard } from './NotificationCard';

// | 'CREATED_EVENT'
// | 'UPDATED_EVENT'
// | 'REQUEST_ACCEPTED'
// | 'CANCELED_EVENT'
// | 'NEW_INCOMING_REQUEST'
// | 'REQUEST_NOT_ACCEPTED'
// | 'REPLIED_EVENT'

const KID = {
  id: 0,
  avatar: 2,
  type: 'KID',
  birthYear: 2000,
  name: 'Kid',
  familyId: 1,
};

const NotificationCardMeta = {
  title: 'components/cards/NotificationCard',
  component: NotificationCard,
  decorators: [
    Story => (
      <View
        style={{
          marginHorizontal: 24,
          gap: 8,
        }}>
        <NotificationCard
          notification={{
            type: 'NEW_EVENT_CREATED',
            senderFamily: {
              id: 1,
            },
            event: {
              type: 'OPEN_HOUSE',
              hostKids: [KID],
              guestKids: [KID],
              startDate: '2024-08-09T11:10:41.21',
              endDate: '2024-08-09T13:10:41.21',
            },
          }}
        />
        <NotificationCard
          notification={{
            type: 'EVENT_UPDATED',
            senderFamily: {
              id: 1,
            },
            event: {
              type: 'OPEN_HOUSE',
              hostKids: [KID],
              guestKids: [KID],
              startDate: '2024-08-09T11:10:41.21',
              endDate: '2024-08-08T11:10:41.21',
            },
          }}
        />
        <NotificationCard
          notification={{
            type: 'EVENT_CANCELED',
            senderFamily: {
              id: 1,
            },
            event: {
              type: 'OPEN_HOUSE',
              hostKids: [KID],
              guestKids: [KID],
              startDate: '2024-08-09T11:10:41.21',
              endDate: '2024-08-08T11:10:41.21',
            },
          }}
        />
        <NotificationCard
          notification={{
            type: 'INVITATION_REPLIED',
            senderFamily: {
              id: 1,
            },
            event: {
              type: 'OPEN_HOUSE',
              hostKids: [KID],
              guestKids: [KID],
              startDate: '2024-08-09T11:10:41.21',
              endDate: '2024-08-08T11:10:41.21',
            },
          }}
        />
        <NotificationCard notification={{ type: 'REQUEST_ACCEPTED' }} />
        <NotificationCard notification={{ type: 'NEW_INCOMING_REQUEST' }} />
        <NotificationCard notification={{ type: 'REQUEST_NOT_ACCEPTED' }} />
      </View>
    ),
  ],
};

export default NotificationCardMeta;

export const Basic = {};
