import React from 'react';
import { View } from 'react-native';

import { ChildCard } from './ChildCard';

const ChildCardMeta = {
  title: 'components/cards/ChildCard',
  component: ChildCard,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default ChildCardMeta;

export const Basic = {
  args: {
    child: {
      name: 'Test',
      birthYear: 8,
      avatar: 7,
      type: 'KID',
    },
  },
};
