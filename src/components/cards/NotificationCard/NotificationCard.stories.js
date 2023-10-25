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

const NotificationCardMeta = {
  title: 'components/cards/NotificationCard',
  component: NotificationCard,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
          marginHorizontal: 24,
          gap: 8,
        }}>
        <NotificationCard notification={{ type: 'CREATED_EVENT' }} />
        <NotificationCard notification={{ type: 'UPDATED_EVENT' }} />
        <NotificationCard notification={{ type: 'REQUEST_ACCEPTED' }} />
        <NotificationCard notification={{ type: 'CANCELED_EVENT' }} />
        <NotificationCard notification={{ type: 'NEW_INCOMING_REQUEST' }} />
        <NotificationCard notification={{ type: 'REQUEST_NOT_ACCEPTED' }} />
        <NotificationCard notification={{ type: 'REPLIED_EVENT' }} />
      </View>
    ),
  ],
};

export default NotificationCardMeta;

export const Basic = {};
